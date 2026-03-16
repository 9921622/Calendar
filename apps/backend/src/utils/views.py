from flask.views import View, MethodView
from flask import request, jsonify, abort, make_response
from sqlalchemy.inspection import inspect

from conf import db


class ObjectMixin:
    """Grab a single object for view use.
    Define:
        model = model that you want this view to use
        pk = primary key that is used in the url
        pk_type = data type of pk
    """

    model = None
    pk = 'pk'
    pk_type = int

    def get_object(self):
        if self.model is None:
            raise RuntimeError('define the model class for `model`')

        if self.pk not in inspect(self.model).columns:
            abort(make_response(jsonify(error=f'expected `{self.pk}` field'), 400))

        value = request.args.get(self.pk, type=self.pk_type)
        if value is None:
            abort(make_response(jsonify(error=f'`{self.pk}` field error'), 400))

        obj = db.session.get(self.model, value)
        if obj is None:
            abort(make_response(jsonify(error=f'{self.model.__name__} with {self.pk}={value} not found'), 404))

        return obj


class RESTView(MethodView, ObjectMixin):
    """
    Define:
        model_schema = flask-sql-marshmallow schema associated with self.model
    """

    model_schema = None
    require_object_for = {'get', 'put', 'patch', 'delete'}

    def dispatch_request(self, *args, **kwargs):
        if self.model_schema is None:
            raise RuntimeError('define `schema` for this view')
        self.schema = self.model_schema()

        if request.method.lower() in self.require_object_for:
            self.object = self.get_object()

        return super().dispatch_request(*args, **kwargs)

    def get_json(self):
        data = request.get_json(silent=True)
        if not data:
            abort(make_response(jsonify(error='Missing JSON body'), 400))
        del data[self.pk]  # else get Unknown field on schema.loads
        return data

    def get(self):
        return jsonify(self.schema.dump(self.object)), 200

    def post(self):
        data = self.get_json()

        # validate and deserialize object
        try:
            obj = self.schema.load(data, session=db.session, transient=True)
        except Exception as err:
            abort(make_response(jsonify(error=str(err)), 400))

        # add
        db.session.add(obj)
        db.session.commit()

        return jsonify(self.schema.dump(obj)), 201

    def delete(self):
        db.session.delete(self.object)
        db.session.commit()

        return '', 204

    def put(self):
        raise NotImplementedError('teeheeteeheeteeheeteeheeteehee')

    def patch(self):
        raise NotImplementedError('teeheeteeheeteeheeteeheeteehee')
