import json
import logging
import os
import sys


LOG_LEVEL = os.getenv("LOG_LEVEL", "INFO").upper()
LOG_FORMAT = os.getenv("LOG_FORMAT", "text").lower()

logger = logging.getLogger("condessa_da_penha")
logger.setLevel(getattr(logging, LOG_LEVEL, logging.INFO))


TEXT_LOG_FORMAT = "[%(asctime)s] [%(levelname)s] [%(name)s] %(message)s"
DATE_FORMAT = "%Y-%m-%d %H:%M:%S"


class JsonFormatter(logging.Formatter):
	def format(self, record: logging.LogRecord) -> str:
		payload = {
			"timestamp": self.formatTime(record, datefmt=DATE_FORMAT),
			"level": record.levelname,
			"logger": record.name,
			"message": record.getMessage(),
		}
		return json.dumps(payload, ensure_ascii=True)


console_handler = logging.StreamHandler(sys.stdout)
console_handler.setLevel(getattr(logging, LOG_LEVEL, logging.INFO))
if LOG_FORMAT == "json":
	console_handler.setFormatter(JsonFormatter())
else:
	console_handler.setFormatter(logging.Formatter(TEXT_LOG_FORMAT, datefmt=DATE_FORMAT))
logger.addHandler(console_handler)


file_handler = logging.FileHandler("app.log", encoding="utf-8")
file_handler.setLevel(getattr(logging, LOG_LEVEL, logging.INFO))
if LOG_FORMAT == "json":
	file_handler.setFormatter(JsonFormatter())
else:
	file_handler.setFormatter(logging.Formatter(TEXT_LOG_FORMAT, datefmt=DATE_FORMAT))
logger.addHandler(file_handler)


def log_info(msg, **kwargs): logger.info(msg, **kwargs)
def log_debug(msg, **kwargs): logger.debug(msg, **kwargs)
def log_warning(msg, **kwargs): logger.warning(msg, **kwargs)
def log_error(msg, **kwargs): logger.error(msg, **kwargs)
def log_critical(msg, **kwargs): logger.critical(msg, **kwargs)