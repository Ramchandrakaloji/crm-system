customers = [
    {"id": 1, "name": "Aarav Shah", "email": "aarav@example.com", "total_orders": 3, "total_spent": 2500.00, "status": "active"},
    {"id": 2, "name": "Priya Mehta", "email": "priya@example.com", "total_orders": 5, "total_spent": 4800.00, "status": "active"},
    {"id": 3, "name": "Rohit Verma", "email": "rohit@example.com", "total_orders": 1, "total_spent": 999.00, "status": "inactive"},
    {"id": 4, "name": "Sneha Patil", "email": "sneha@example.com", "total_orders": 7, "total_spent": 8200.00, "status": "vip"},
    {"id": 5, "name": "Karan Joshi", "email": "karan@example.com", "total_orders": 2, "total_spent": 1500.00, "status": "active"},
]

orders = [
    {"id": 101, "customer_id": 1, "customer_name": "Aarav Shah", "status": "delivered", "total": 800.00, "date": "2024-03-01", "items": ["Laptop Stand", "USB Hub"]},
    {"id": 102, "customer_id": 2, "customer_name": "Priya Mehta", "status": "shipped", "total": 1200.00, "date": "2024-03-10", "items": ["Mechanical Keyboard"]},
    {"id": 103, "customer_id": 3, "customer_name": "Rohit Verma", "status": "pending", "total": 999.00, "date": "2024-03-15", "items": ["Wireless Mouse"]},
    {"id": 104, "customer_id": 4, "customer_name": "Sneha Patil", "status": "delivered", "total": 2500.00, "date": "2024-03-18", "items": ["Monitor", "HDMI Cable"]},
    {"id": 105, "customer_id": 5, "customer_name": "Karan Joshi", "status": "processing", "total": 750.00, "date": "2024-03-20", "items": ["Webcam"]},
    {"id": 106, "customer_id": 1, "customer_name": "Aarav Shah", "status": "delivered", "total": 1200.00, "date": "2024-03-22", "items": ["Monitor Stand"]},
    {"id": 107, "customer_id": 4, "customer_name": "Sneha Patil", "status": "shipped", "total": 3100.00, "date": "2024-03-25", "items": ["Gaming Chair"]},
]

workflow_log = []
agent_log = []