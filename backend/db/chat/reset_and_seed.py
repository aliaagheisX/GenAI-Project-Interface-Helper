import random
from sqlmodel import Session, text
from datetime import datetime
from db.chat.db import engine, init_db
from db.chat.models import Chat, Message, MessageRoles  # Import models so SQLModel knows about them

def drop_all_tables():
    """Drop all tables in the database."""
    print("🗑️  Dropping all tables...")
    with Session(engine) as session:
        # Drop tables in correct order (messages first due to foreign key)
        session.exec(text("DROP TABLE IF EXISTS message CASCADE"))
        session.exec(text("DROP TABLE IF EXISTS chat CASCADE"))
        session.exec(text("DROP TYPE IF EXISTS messageroles CASCADE"))
        session.commit()
    print("✅ Tables dropped successfully!")

if __name__ == "__main__":
    # Drop existing tables
    drop_all_tables()
    
    # Recreate schema
    print("🔄 Initializing database schema...")
    init_db()
    print("✅ Database schema initialized!")
    
    # Run seed
    print("🌱 Seeding database...")
    from db.chat.seed import CHAT_TITLES, MESSAGES
    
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
    
    print("✅ Seed complete — data inserted into database!")

