<?php

use App\Enums\Role;
use App\Models\User;

test('guests are redirected to the login page', function () {
    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('login'));
});

test('authenticated customers are redirected to the home page', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('home'));
});

test('authenticated admins are redirected to the admin dashboard', function () {
    $admin = User::factory()->create(['role' => Role::ADMIN]);
    $this->actingAs($admin);

    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('admin.dashboard'));
});

test('authenticated pharmacists are redirected to admin orders', function () {
    $pharmacist = User::factory()->create(['role' => Role::PHARMACIST]);
    $this->actingAs($pharmacist);

    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('admin.orders.index'));
});
