<?php

namespace App\Http\Controllers;

abstract class Controller
{
    public function index()
    {
        $weather = [
            'kota' => 'Surabaya',
            'tanggal' => now()->translatedFormat('l, d F Y'),
            'suhu' => '32°C',
            'kelembapan' => '70%',
            'angin' => '12 km/j',
            'deskripsi' => 'Cerah Berawan',
            'ikon' => '🌤️'
        ];

        return view('profile', compact('weather'));
    }
}
