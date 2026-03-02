<?php

namespace App\Http\Controllers;

use App\Facades\WebsiteService\SocialLinkService;
use App\Models\SocialLink;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SocialLinkController extends Controller
{
    public function index() {}

    public function create() {}

    public function store(Request $request): JsonResponse
    {

        try {
            $data = $request->all();
            $socialLink = SocialLinkService::store($data);
            return response()->json($socialLink, Response::HTTP_CREATED);

        } catch (\Exception $exception) {
            return response()->json([
                'status' => 'error',
                'message' => $exception->getMessage(),
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function update(Request $request, SocialLink $link): JsonResponse
    {

        try {
            $data = $request->all();
            $socialLink = SocialLinkService::update($data, $link);
            return response()->json($socialLink, Response::HTTP_ACCEPTED);

        } catch (\Exception $exception) {
            return response()->json([
                'status' => 'error',
                'message' => $exception->getMessage(),
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function destroy(SocialLink $link): JsonResponse
    {
        try {
            SocialLinkService::delete($link);
            return response()->json([
                'status' => 'success',
                'message' => 'Block Store Deleted Successfully',
            ]);
        } catch (\Exception $exception) {
            return response()->json([
                'status' => 'error',
                'message' => $exception->getMessage(),
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
