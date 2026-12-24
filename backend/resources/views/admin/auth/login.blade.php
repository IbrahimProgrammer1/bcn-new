@extends('admin.layout')

@section('title', 'Sign in')

@section('content')
<section class="login-card" aria-labelledby="login-title">
    <div class="brand" style="padding:0">
        <span class="brand-mark">BCN</span>
        <span class="brand-text">
            <strong>British College of Nursing</strong>
            <span>Website Admin</span>
        </span>
    </div>

    <h1 id="login-title">Welcome back</h1>
    <p class="subtitle">Sign in to edit website pages, courses, news, and photos.</p>

    @if ($errors->any())
        <div class="alert alert-error" role="alert" style="margin-bottom:20px">
            <strong>Could not sign in:</strong>
            <ul>
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form method="POST" action="{{ route('admin.login.store') }}">
        @csrf
        <div class="field">
            <label for="email">Email address</label>
            <input id="email" class="input" name="email" type="email" value="{{ old('email') }}" autocomplete="username" placeholder="admin@britishnursing.edu" required autofocus>
        </div>

        <div class="field">
            <label for="password">Password</label>
            <input id="password" class="input" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" required>
        </div>

        <label style="display:flex;align-items:center;gap:8px;margin-bottom:22px;font-size:13.5px;color:var(--ink-secondary);cursor:pointer">
            <input type="checkbox" name="remember" value="1" style="width:16px;height:16px;accent-color:var(--accent)">
            <span>Keep me signed in</span>
        </label>

        <button class="btn" type="submit" style="width:100%;height:44px;font-size:14.5px">Sign in</button>
    </form>
</section>
@endsection
