<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ServiceRequest;
use App\Http\Resources\ServiceResource;
use App\Models\Service;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;

class ServiceController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        $services = Service::query()->with('images')->orderBy('sort_order')->get();

        return ServiceResource::collection($services);
    }

    public function store(ServiceRequest $request): ServiceResource
    {
        $data = $request->safe()->except(['image', 'images']);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('services', 'public');
            if (! $path) {
                abort(500, 'The service image could not be saved. Check the server upload storage and try again.');
            }
            $data['image_path'] = $path;
        }

        $service = Service::create($data);
        $this->storeImages($request, $service);

        return new ServiceResource($service->refresh()->load('images'));
    }

    public function show(Service $service): ServiceResource
    {
        return new ServiceResource($service->load('images'));
    }

    public function update(ServiceRequest $request, Service $service): ServiceResource
    {
        $data = $request->safe()->except(['image', 'images']);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('services', 'public');
            if (! $path) {
                abort(500, 'The service image could not be saved. Check the server upload storage and try again.');
            }
            if ($service->image_path) {
                Storage::disk('public')->delete($service->image_path);
            }
            $data['image_path'] = $path;
        }

        $service->update($data);
        $this->storeImages($request, $service);

        return new ServiceResource($service->refresh()->load('images'));
    }

    public function destroy(Service $service): Response
    {
        if ($service->image_path) {
            Storage::disk('public')->delete($service->image_path);
        }

        foreach ($service->images as $image) {
            Storage::disk('public')->delete($image->image_path);
        }

        $service->delete();

        return response()->noContent();
    }

    private function storeImages(ServiceRequest $request, Service $service): void
    {
        $nextSortOrder = (int) $service->images()->max('sort_order') + 1;
        foreach ($request->file('images', []) as $index => $file) {
            $path = $file->store('services', 'public');
            if (! $path) {
                abort(500, 'A service gallery image could not be saved. Check the server upload storage and try again.');
            }
            $service->images()->create(['image_path' => $path, 'sort_order' => $nextSortOrder + $index]);
        }
    }
}
