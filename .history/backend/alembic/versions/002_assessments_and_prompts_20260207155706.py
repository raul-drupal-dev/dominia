"""add assessments/questions and subject prompt template

Revision ID: 002_assessments_and_prompts
Revises: 001_initial_schema
Create Date: 2026-02-07
"""

from alembic import op
import sqlalchemy as sa

revision = "002_assessments_and_prompts"
down_revision = "001_initial_schema"
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Add prompt template to subjects
    op.add_column("subjects", sa.Column("prompt_template", sa.String(length=4000), nullable=True))

    # Create assessments table
    op.create_table(
        "assessments",
        sa.Column("id", sa.UUID(as_uuid=True), primary_key=True),
        sa.Column("subject_id", sa.UUID(as_uuid=True), sa.ForeignKey("subjects.id"), nullable=False),
        sa.Column("unit_id", sa.UUID(as_uuid=True), sa.ForeignKey("units.id"), nullable=True),
        sa.Column("mode", sa.String(length=50), nullable=False),
        sa.Column("rag_ratio", sa.Float(), nullable=True),
        sa.Column("model_name", sa.String(length=255), nullable=True),
        sa.Column("provider", sa.String(length=255), nullable=True),
        sa.Column("language", sa.String(length=20), nullable=True),
        sa.Column("time_limit_seconds", sa.Integer(), nullable=True),
        sa.Column("prompt_user", sa.String(length=2000), nullable=True),
        sa.Column("created_at", sa.DateTime(), nullable=True),
    )
    op.create_index("ix_assessments_subject_id", "assessments", ["subject_id"])
    op.create_index("ix_assessments_unit_id", "assessments", ["unit_id"])

    # Create questions table
    op.create_table(
        "questions",
        sa.Column("id", sa.UUID(as_uuid=True), primary_key=True),
        sa.Column("assessment_id", sa.UUID(as_uuid=True), sa.ForeignKey("assessments.id"), nullable=False),
        sa.Column("subject_id", sa.UUID(as_uuid=True), sa.ForeignKey("subjects.id"), nullable=False),
        sa.Column("unit_id", sa.UUID(as_uuid=True), sa.ForeignKey("units.id"), nullable=True),
        sa.Column("text", sa.String(length=4000), nullable=False),
        sa.Column("options_json", sa.JSON(), nullable=False),
        sa.Column("answer", sa.String(length=10), nullable=False),
        sa.Column("explanation", sa.String(length=4000), nullable=True),
        sa.Column("difficulty", sa.Integer(), nullable=True),
        sa.Column("source_type", sa.String(length=50), nullable=True),
        sa.Column("source_ref", sa.JSON(), nullable=True),
        sa.Column("created_at", sa.DateTime(), nullable=True),
    )
    op.create_index("ix_questions_assessment_id", "questions", ["assessment_id"])
    op.create_index("ix_questions_subject_id", "questions", ["subject_id"])
    op.create_index("ix_questions_unit_id", "questions", ["unit_id"])


def downgrade() -> None:
    op.drop_index("ix_questions_unit_id", table_name="questions")
    op.drop_index("ix_questions_subject_id", table_name="questions")
    op.drop_index("ix_questions_assessment_id", table_name="questions")
    op.drop_table("questions")
    op.drop_index("ix_assessments_unit_id", table_name="assessments")
    op.drop_index("ix_assessments_subject_id", table_name="assessments")
    op.drop_table("assessments")
    op.drop_column("subjects", "prompt_template")
