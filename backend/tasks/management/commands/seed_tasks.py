from django.core.management.base import BaseCommand

from tasks.models import Task


class Command(BaseCommand):
    help = "Seed the database with sample tasks for demo purposes."

    def handle(self, *args, **options):
        sample_tasks = [
            {
                "title": "Set up project repository",
                "description": "Initialize Git repo and push the initial commit.",
                "status": Task.STATUS_DONE,
            },
            {
                "title": "Design database schema",
                "description": "Define the Task model fields and relationships.",
                "status": Task.STATUS_DONE,
            },
            {
                "title": "Build REST API endpoints",
                "description": "Implement list, create, retrieve and update endpoints.",
                "status": Task.STATUS_IN_PROGRESS,
            },
            {
                "title": "Build React frontend",
                "description": "Create the form, task list and status filter UI.",
                "status": Task.STATUS_IN_PROGRESS,
            },
            {
                "title": "Write README documentation",
                "description": "Document setup steps for backend and frontend.",
                "status": Task.STATUS_PENDING,
            },
            {
                "title": "Add automated tests",
                "description": "",
                "status": Task.STATUS_PENDING,
            },
            {
                "title": "Deploy to staging",
                "description": "Out of scope for now, but listed as a future task.",
                "status": Task.STATUS_PENDING,
            },
        ]

        created_count = 0
        for task_data in sample_tasks:
            _, created = Task.objects.get_or_create(
                title=task_data["title"],
                defaults={
                    "description": task_data["description"],
                    "status": task_data["status"],
                },
            )
            if created:
                created_count += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Seeding complete. Created {created_count} new task(s). "
                f"Total tasks in DB: {Task.objects.count()}."
            )
        )
