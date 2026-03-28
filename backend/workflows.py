from groq_ai import generate_workflow_message
from mock_data import workflow_log
from datetime import datetime

def trigger_workflow(event_type, customer_name, order_id, items=[]):
    message = generate_workflow_message(event_type, customer_name, order_id, items)
    log_entry = {
        "id": len(workflow_log) + 1,
        "event": event_type,
        "customer": customer_name,
        "order_id": order_id,
        "message": message,
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    }
    workflow_log.append(log_entry)
    return log_entry

def get_workflow_log():
    return workflow_log