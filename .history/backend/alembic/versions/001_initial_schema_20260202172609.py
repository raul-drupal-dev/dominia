"""initial schema placeholder

Revision ID: 001_initial_schema
Revises: 
Create Date: 2026-01-27
"""

from alembic import op
import sqlalchemy as sa

revision = "001_initial_schema"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Create subjects table
    op.create_table(
        "subjects",
        sa.Column("id", sa.UUID(as_uuid=True), primary_key=True),
        sa.Column("name", sa.String(length=255), nullable=False),
    )

    # Create units table
    op.create_table(
        "units",
        sa.Column("id", sa.UUID(as_uuid=True), primary_key=True),
        sa.Column("subject_id", sa.UUID(as_uuid=True), sa.ForeignKey("subjects.id"), nullable=False),
        sa.Column("name", sa.String(length=255), nullable=False),
    )

    # Create modules table
    op.create_table(
        "modules",
        sa.Column("id", sa.UUID(as_uuid=True), primary_key=True),
        sa.Column("name", sa.String(length=255), nullable=False),
        sa.Column("version", sa.String(length=50), nullable=True),
        sa.Column("type", sa.String(length=50), nullable=True),
        sa.Column("enabled", sa.Boolean(), nullable=True),
        sa.Column("description", sa.String(length=500), nullable=True),
    )

    # Create documents table
    op.create_table(
        "documents",
        sa.Column("id", sa.UUID(as_uuid=True), primary_key=True),
        sa.Column("unit_id", sa.UUID(as_uuid=True), sa.ForeignKey("units.id"), nullable=False),
        sa.Column("name", sa.String(length=255), nullable=False),
        sa.Column("size_bytes", sa.Integer(), nullable=True),
        sa.Column("status", sa.String(length=50), nullable=True),
        sa.Column("progress_percent", sa.Integer(), nullable=True),
        sa.Column("error_message", sa.String(length=1000), nullable=True),
        sa.Column("error_detail", sa.String(length=4000), nullable=True),
        sa.Column("processing_started_at", sa.DateTime(), nullable=True),
        sa.Column("processing_completed_at", sa.DateTime(), nullable=True),
    )

    # Create chunks table (embeddings stored as bytea placeholder for pgvector)
    op.create_table(
        "chunks",
        sa.Column("id", sa.UUID(as_uuid=True), primary_key=True),
        sa.Column("document_id", sa.UUID(as_uuid=True), sa.ForeignKey("documents.id"), nullable=False),
        sa.Column("unit_id", sa.UUID(as_uuid=True), sa.ForeignKey("units.id"), nullable=True),
        sa.Column("subject_id", sa.UUID(as_uuid=True), sa.ForeignKey("subjects.id"), nullable=True),
        sa.Column("text", sa.Text(), nullable=False),
        sa.Column("embedding", sa.LargeBinary(), nullable=True),
        sa.Column("embedding_model", sa.String(length=255), nullable=True),
        sa.Column("embedding_version", sa.String(length=255), nullable=True),
        sa.Column("embedding_dimension", sa.Integer(), nullable=True),
        sa.Column("section_title", sa.String(length=255), nullable=True),
        sa.Column("page_start", sa.Integer(), nullable=True),
        sa.Column("page_end", sa.Integer(), nullable=True),
        sa.Column("token_count", sa.Integer(), nullable=True),
        sa.Column("created_at", sa.DateTime(), nullable=True),
    )

    # Create tags table
    op.create_table(
        "tags",
        sa.Column("id", sa.UUID(as_uuid=True), primary_key=True),
        sa.Column("subject_id", sa.UUID(as_uuid=True), sa.ForeignKey("subjects.id"), nullable=True),
        sa.Column("name", sa.String(length=255), nullable=False),
        sa.Column("origin", sa.String(length=50), nullable=True),
    )


def downgrade() -> None:
    op.drop_table("tags")
    op.drop_table("chunks")
    op.drop_table("documents")
    op.drop_table("modules")
    op.drop_table("units")
    op.drop_table("subjects")
