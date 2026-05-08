import bcrypt

from database import SessionLocal, User, init_db

SEED_EMAIL = "admin@example.com"
SEED_PASSWORD = "admin123"


def seed():
    init_db()
    db = SessionLocal()
    try:
        existing = db.query(User).filter(User.email == SEED_EMAIL).first()
        if existing:
            print(f"User {SEED_EMAIL} already exists.")
            return
        password_hash = bcrypt.hashpw(
            SEED_PASSWORD.encode(), bcrypt.gensalt()
        ).decode()
        user = User(email=SEED_EMAIL, password_hash=password_hash)
        db.add(user)
        db.commit()
        print(f"Seeded user: {SEED_EMAIL} / {SEED_PASSWORD}")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
