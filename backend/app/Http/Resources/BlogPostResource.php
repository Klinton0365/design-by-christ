<?php

namespace App\Http\Resources;

use App\Support\PublicAssetUrl;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BlogPostResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'excerpt' => $this->excerpt,
            'body' => $this->body,
            'cover_image_url' => $this->cover_image_path
                ? PublicAssetUrl::fromRequest($request, $this->cover_image_path)
                : null,
            'tags' => $this->tags ?? [],
            'author_name' => $this->author_name,
            'pull_quote' => $this->pull_quote,
            'pull_quote_attribution' => $this->pull_quote_attribution,
            'is_published' => $this->is_published,
            'show_on_home' => $this->show_on_home,
            'published_at' => $this->published_at?->toIso8601String(),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
