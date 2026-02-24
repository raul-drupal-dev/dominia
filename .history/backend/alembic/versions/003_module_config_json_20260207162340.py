"""add module config_json

Revision ID: 003_module_config_json
Revises: 002_assessments_and_prompts
Create Date: 2026-02-07
"""

from alembic import op
import sqlalchemy as sa

revision = "003_module_config_json"
down_revision = "002_assessments_and_prompts"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("modules", sa.Column("config_json", sa.JSON(), nullable=True))


def downgrade() -> None:
    op.drop_column("modules", "config_json")
