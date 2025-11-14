import random
from datetime import datetime
from sqlmodel import Session
from .models import Chat, Message, MessageRoles
from .db import engine, init_db

init_db()

# Example dataset
CHAT_TITLES = [
    "Building a chatbot",
    "Exploring Mars Rover data",
    "Daily journal",
    "Cooking assistant",
]

MESSAGES = [
    ("human", "Hey, can you help me with something?"),
    ("assistant", "Of course! What do you need help with?"),
    ("human", "I want to analyze some Mars rover images."),
    ("assistant", "Sure! Upload the data and I’ll start exploring."),
    ("tool", "Fetched 12 image files from /mars/data"),
    ("assistant", "Processing complete — I found interesting rock formations."),
]

with Session(engine) as session:
    for title in CHAT_TITLES:
        chat = Chat(title=title)
        session.add(chat)
        session.commit()
        session.refresh(chat)

        # random number of messages per chat
        for i in range(random.randint(3, 6)):
            role_str, content = random.choice(MESSAGES)
            msg = Message(
                chat_id=chat.id,
                role=MessageRoles(role_str),
                content=content,
                title=f"Message {i+1} - {datetime.now().strftime('%H:%M:%S')}",
            )
            session.add(msg)
        session.commit()

print("✅ Seed complete — data inserted into Supabase!")
