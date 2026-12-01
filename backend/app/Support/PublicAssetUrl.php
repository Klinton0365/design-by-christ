<?php

namespace App\Support;

use Illuminate\Http\Request;

class PublicAssetUrl
{
    public static function fromRequest(Request $request, string $path): string
    {
        return rtrim($request->getSchemeAndHttpHost(), '/').'/'.ltrim($path, '/');
    }
}
