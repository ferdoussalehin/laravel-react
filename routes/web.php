<?php

use App\Http\Controllers\ProductController;
use App\Http\Controllers\StudentsController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('auth.login');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    // Route::controller(studentsController::class)->group(function(){
    //     Route::get('/students', 'index')->name('students');
    // });
    Route::get('students', [StudentsController::class, 'index'])->name('students');
    Route::resource('products', ProductController::class);
});

/*
Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');
*/
require __DIR__.'/settings.php';
