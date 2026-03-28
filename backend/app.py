from flask import Flask, jsonify, request
from flask_cors import CORS
from mock_data import customers, orders, agent_log
from groq_ai import generate_response, run_agent
from workflows import trigger_workflow, get_workflow_log
from datetime import datetime

app = Flask(__name__)
CORS(app, origins="*")

@app.route('/api/dashboard', methods=['GET'])
def dashboard():
    return jsonify({
        "total_customers": len(customers),
        "total_orders": len(orders),
        "pending_orders": len([o for o in orders if o['status'] == 'pending']),
        "delivered_orders": len([o for o in orders if o['status'] == 'delivered']),
        "total_revenue": sum(o['total'] for o in orders),
        "vip_customers": len([c for c in customers if c['status'] == 'vip']),
    })

@app.route('/api/customers', methods=['GET'])
def get_customers():
    return jsonify(customers)

@app.route('/api/orders', methods=['GET'])
def get_orders():
    return jsonify(orders)

@app.route('/api/orders/<int:order_id>', methods=['GET'])
def get_order(order_id):
    order = next((o for o in orders if o['id'] == order_id), None)
    if not order:
        return jsonify({"error": "Order not found"}), 404
    return jsonify(order)

@app.route('/api/ai/respond', methods=['POST'])
def ai_respond():
    data = request.json
    query = data.get('query', '')
    context = data.get('context', '')
    response = generate_response(query, context)
    return jsonify({"response": response})

@app.route('/api/workflow/trigger', methods=['POST'])
def trigger():
    data = request.json
    result = trigger_workflow(
        data.get('event_type'),
        data.get('customer_name'),
        data.get('order_id'),
        data.get('items', [])
    )
    return jsonify(result)

@app.route('/api/workflow/log', methods=['GET'])
def workflow_log_route():
    return jsonify(get_workflow_log())

@app.route('/api/agent/run', methods=['POST'])
def run_agent_route():
    data = request.json
    customer_id = data.get('customer_id')
    customer = next((c for c in customers if c['id'] == customer_id), None)
    if not customer:
        return jsonify({"error": "Customer not found"}), 404
    result = run_agent(customer, orders)
    result['timestamp'] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    agent_log.append(result)
    return jsonify(result)

@app.route('/api/agent/run-all', methods=['POST'])
def run_agent_all():
    results = []
    for customer in customers:
        result = run_agent(customer, orders)
        result['timestamp'] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        agent_log.append(result)
        results.append(result)
    return jsonify(results)

@app.route('/api/agent/log', methods=['GET'])
def agent_log_route():
    return jsonify(agent_log)

if __name__ == '__main__':
    app.run(debug=True, port=5000)