from conf import db

class EventModel(db.Model):
    __tablename__ = 'calendar_events'
    pk = db.Column(db.Integer, primary_key=True)
    
    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text, nullable=True)
    start_time = db.Column(db.DateTime, nullable=False)
    end_time = db.Column(db.DateTime, nullable=False)
    color = db.Column(db.String(7), nullable=False)  # Hex color code, e.g., "#FF5733"

    calendar_id = db.Column(db.Integer, db.ForeignKey('calendars.pk'), nullable=False)
    calendar = db.relationship('CalendarModel', backref=db.backref('events', lazy=True))
