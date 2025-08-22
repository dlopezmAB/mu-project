from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.http import JsonResponse


@api_view(['GET'])
def api_root(request):
    """
    Endpoint raíz de la API
    """
    return Response({
        'message': 'API del Proyecto MU',
        'version': '1.0.0',
        'endpoints': {
            'health': '/api/health/',
        }
    })


@api_view(['GET'])
def health_check(request):
    """
    Health check de la API
    """
    return JsonResponse({
        'status': 'healthy',
        'timestamp': '2024-01-01T00:00:00Z'
    }) 