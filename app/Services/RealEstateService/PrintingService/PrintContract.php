<?php

namespace App\Services\RealEstateService\PrintingService;

use App\Models\Lead;

interface PrintContract
{
    public function print(Lead  $lead, array $data) : void;
}
