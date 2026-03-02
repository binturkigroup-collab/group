<?php

namespace App\Services\RealEstateService\PrintingService;

use App\Models\Lead;

class PrintPropertyService implements PrintContract
{
    public function print(Lead $lead, array $data): void
    {
        dd('PrintPropertyService');
    }
}
