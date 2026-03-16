from conf import db

class CalendarModel(db.Model):
    __tablename__ = 'calendars'

    pk = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text, nullable=True)
