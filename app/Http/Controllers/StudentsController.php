<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentsController extends Controller
{
    public function index()
    {
        $students = Student::orderBy('id', 'DESC')->get();
        return Inertia::render('students/index', [
            'students' => $students
        ]);
    }
}
