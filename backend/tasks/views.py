from rest_framework import generics, status as http_status
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response

from .models import Task
from .serializers import TaskSerializer

VALID_STATUSES = [choice[0] for choice in Task.STATUS_CHOICES]


class TaskListCreateView(generics.ListCreateAPIView):
    """
    GET  /api/tasks/             -> list all tasks (optionally filtered by ?status=)
    POST /api/tasks/             -> create a new task
    """

    serializer_class = TaskSerializer

    def get_queryset(self):
        queryset = Task.objects.all()
        status_param = self.request.query_params.get("status")

        if status_param is not None:
            if status_param not in VALID_STATUSES:
                raise ValidationError(
                    {
                        "status": (
                            f"Invalid status '{status_param}'. "
                            f"Must be one of: {', '.join(VALID_STATUSES)}."
                        )
                    }
                )
            queryset = queryset.filter(status=status_param)

        return queryset

    def list(self, request, *args, **kwargs):
        # get_queryset can raise ValidationError -> DRF turns this into a 400
        # automatically, but we make sure it happens before serialization.
        queryset = self.filter_queryset(self.get_queryset())
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data, status=http_status.HTTP_200_OK)


class TaskRetrieveUpdateView(generics.RetrieveUpdateAPIView):
    """
    GET   /api/tasks/<id>/  -> retrieve a single task
    PATCH /api/tasks/<id>/  -> partially update a task (e.g. status)
    PUT   /api/tasks/<id>/  -> fully update a task
    """

    queryset = Task.objects.all()
    serializer_class = TaskSerializer
