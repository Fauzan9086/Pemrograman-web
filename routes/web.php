<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});
Route::post('/forecast/local', [ForecastController::class, 'localForecast'])->name('forecast.local');
?>
