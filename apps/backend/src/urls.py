from flask import Blueprint

from settings import Settings
from . import views


# backend_views = Blueprint(
#     'backend',
#     __name__,
#     template_folder=Settings.instance().TEMPLATE_PATH,
#     url_prefix='/api',
# )

# backend_views.add_url_rule('/test', view_func=views.TestView.as_view('test'))
# backend_views.add_url_rule(
#     '/session',
#     view_func=views.PlaylistSessionAPI.as_view('playlist_api'),
#     methods=['GET', 'POST'],
# )
