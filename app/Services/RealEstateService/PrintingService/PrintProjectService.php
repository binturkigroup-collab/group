<?php

namespace App\Services\RealEstateService\PrintingService;

use App\Events\SendBrochureEvent;
use App\Facades\RealEstateService\ProjectService;
use App\Models\Lead;

class PrintProjectService implements PrintContract
{

    public function print(Lead $lead, array $data): void
    {
        $reference = $lead->reference()->first();
        $brochure = ProjectService::getBrochure($reference);
        $objectName = ProjectService::getBlockName($reference->block()->first());
        $url = asset('storage/project/' . json_decode($brochure)->url);

        event(new SendBrochureEvent(
            $data['email'],
            $data['name'],
            $objectName,
            $url,
            $data['type'],
        ));
//        dd('PrintProjectService');
    }
}
