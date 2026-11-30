<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProjectRequest;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;

class ProjectController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        $projects = Project::query()->with('images')->orderBy('sort_order')->get();

        return ProjectResource::collection($projects);
    }

    public function store(ProjectRequest $request): ProjectResource
    {
        $project = Project::create($request->safe()->except('images'));
        $this->storeImages($request, $project);

        return new ProjectResource($project->refresh()->load('images'));
    }

    public function show(Project $project): ProjectResource
    {
        return new ProjectResource($project->load('images'));
    }

    public function update(ProjectRequest $request, Project $project): ProjectResource
    {
        $project->update($request->safe()->except('images'));
        $this->storeImages($request, $project);

        return new ProjectResource($project->refresh()->load('images'));
    }

    public function toggleHome(Request $request, Project $project): ProjectResource
    {
        $data = $request->validate([
            'show_on_home' => ['required', 'boolean'],
        ]);

        $project->update($data);

        return new ProjectResource($project->refresh()->load('images'));
    }

    public function destroy(Project $project): Response
    {
        foreach ($project->images as $image) {
            Storage::disk('public')->delete($image->image_path);
        }

        $project->delete();

        return response()->noContent();
    }

    private function storeImages(ProjectRequest $request, Project $project): void
    {
        $files = $request->file('images', []);
        $nextSortOrder = (int) $project->images()->max('sort_order') + 1;
        $hasCover = $project->images()->where('is_cover', true)->exists();

        foreach ($files as $index => $file) {
            $path = $file->store('projects', 'public');
            if (! $path) {
                abort(500, 'An image could not be saved. Check the server upload storage and try again.');
            }

            $project->images()->create([
                'image_path' => $path,
                'is_cover' => ! $hasCover && $index === 0,
                'sort_order' => $nextSortOrder + $index,
            ]);
        }
    }
}
