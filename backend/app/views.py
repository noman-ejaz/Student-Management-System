from django.shortcuts import render
from rest_framework.views import APIView
from .serializer import StudentSerializer, TeacherSerializer
from django.http.response import JsonResponse
from .models import Student, Teacher
from django.http.response import Http404
from rest_framework.response import Response

# Create your views here.


class StudentView(APIView):


    def get_student(self, pk):
        try:
            student = Student.objects.get(studentId=pk)
            return student
        except:
            return JsonResponse("Student Does Not Exist", safe=False)

    def get(self, request, pk=None):
        if pk:
            data = self.get_student(pk)
            serializer = StudentSerializer(data)
        else:
            data = Student.objects.all()
            serializer = StudentSerializer(data, many=True)
        return Response(serializer.data)
    

    def post(self, request):
        data = request.data
        serializer = StudentSerializer(data=data)

        if serializer.is_valid():
            serializer.save()
            return JsonResponse("Student Created Successfully", safe=False)
        return JsonResponse("Failed to Add Student", safe=False)

    def put(self, request, pk=None):
        student_to_update = Student.objects.get(studentId=pk)
        serializer = StudentSerializer(instance=student_to_update, data=request.data, partial=True)

        if serializer.is_valid():
            serializer.save()
            return JsonResponse("Student Updated Successfully", safe=False)
        return JsonResponse("Failed to Update Student")

    def delete(self, request, pk=None):
        student_to_delete = Student.objects.get(studentId=pk)
        student_to_delete.delete()
        return JsonResponse("Student Deleted Successfully", safe=False)



class TeacherView(APIView):


    def get_teacher(self, pk):
        try:
            teacher = Teacher.objects.get(teacherId=pk)
            return teacher
        except:
            return JsonResponse("Teacher Does Not Exist", safe=False)

    def get(self, request, pk=None):
        if pk:
            data = self.get_teacher(pk)
            serializer = TeacherSerializer(data)
        else:
            data = Teacher.objects.all()
            serializer = TeacherSerializer(data, many=True)
        return Response(serializer.data)
    

    def post(self, request):
        data = request.data
        serializer = TeacherSerializer(data=data)

        if serializer.is_valid():
            serializer.save()
            return JsonResponse("Teacher Created Successfully", safe=False)
        return JsonResponse("Failed to Add Teacher", safe=False)

    def put(self, request, pk=None):
        teacher_to_update = Teacher.objects.get(teacherId=pk)
        serializer = TeacherSerializer(instance=teacher_to_update, data=request.data, partial=True)

        if serializer.is_valid():
            serializer.save()
            return JsonResponse("Teacher Updated Successfully", safe=False)
        return JsonResponse("Failed to Update Teacher")

    def delete(self, request, pk=None):
        teacher_to_delete = Teacher.objects.get(teacherId=pk)
        teacher_to_delete.delete()
        return JsonResponse("Teacher Deleted Successfully", safe=False)