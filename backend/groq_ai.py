from groq import Groq
import json

client = Groq(api_key="API Key")
MODEL = "llama-3.3-70b-versatile"

def generate_response(query, context=""):
    prompt = f"""You are a helpful CRM assistant for an e-commerce store.
Context about the customer/order: {context}
Customer Query: {query}
Give a short, professional, friendly response in 2-3 sentences."""

    chat = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}]
    )
    return chat.choices[0].message.content

def generate_workflow_message(event_type, customer_name, order_id, items=[]):
    prompts = {
        "order_placed": f"Write a warm order confirmation message for {customer_name}, order #{order_id}, items: {', '.join(items)}. Keep it under 3 sentences.",
        "order_shipped": f"Write a shipping update message for {customer_name}, order #{order_id} has been shipped. Keep it under 3 sentences.",
        "order_delivered": f"Write a delivery confirmation and thank you message for {customer_name}, order #{order_id}. Keep it under 3 sentences.",
    }
    prompt = prompts.get(event_type, f"Write a general update for {customer_name} about order #{order_id}.")
    chat = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}]
    )
    return chat.choices[0].message.content

# ── AGENTIC AI CORE ──────────────────────────────────────────────
def run_agent(customer, orders):
    """
    The agent analyses a customer and their orders,
    then DECIDES and EXECUTES an action automatically.
    """
    customer_orders = [o for o in orders if o["customer_id"] == customer["id"]]
    order_summary = json.dumps(customer_orders, indent=2)

    # Step 1: Agent THINKS and decides what action to take
    think_prompt = f"""You are an autonomous CRM agent. Analyse this customer and decide ONE action.

Customer: {json.dumps(customer)}
Their Orders: {order_summary}

Based on this data, decide ONE of these actions:
- send_discount: if customer has not ordered in a while or is inactive
- send_vip_upgrade: if customer has spent more than 5000 total
- send_followup: if customer has a pending or processing order
- send_thankyou: if customer's last order was delivered recently
- no_action: if no action is needed

Respond ONLY in this JSON format, nothing else:
{{
  "action": "action_name_here",
  "reason": "one sentence explanation",
  "priority": "high/medium/low"
}}"""

    think_response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": think_prompt}]
    )

    raw = think_response.choices[0].message.content.strip()

    try:
        decision = json.loads(raw)
    except Exception:
        import re
        match = re.search(r'\{.*?\}', raw, re.DOTALL)
        decision = json.loads(match.group()) if match else {
            "action": "no_action", "reason": "Could not parse agent response", "priority": "low"
        }

    action = decision.get("action", "no_action")
    reason = decision.get("reason", "")
    priority = decision.get("priority", "low")

    # Step 2: Agent EXECUTES — generates the message for the action
    message = ""
    if action == "send_discount":
        msg_prompt = f"Write a short friendly discount offer email for {customer['name']}. Offer 10% off their next order. 2 sentences max."
    elif action == "send_vip_upgrade":
        msg_prompt = f"Write a short VIP upgrade congratulations message for {customer['name']} who has been a loyal customer. 2 sentences max."
    elif action == "send_followup":
        latest = customer_orders[-1] if customer_orders else {}
        msg_prompt = f"Write a short follow-up message for {customer['name']} checking on their order #{latest.get('id','')} status. 2 sentences max."
    elif action == "send_thankyou":
        msg_prompt = f"Write a short thank you message for {customer['name']} for their recent purchase. 2 sentences max."
    else:
        message = "No action required for this customer at this time."
        return {
            "customer_id": customer["id"],
            "customer_name": customer["name"],
            "action": action,
            "reason": reason,
            "priority": priority,
            "message": message
        }

    msg_response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": msg_prompt}]
    )
    message = msg_response.choices[0].message.content.strip()

    return {
        "customer_id": customer["id"],
        "customer_name": customer["name"],
        "action": action,
        "reason": reason,
        "priority": priority,
        "message": message
    }