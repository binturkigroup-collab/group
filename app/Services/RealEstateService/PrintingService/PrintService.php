<?php

namespace App\Services\RealEstateService\PrintingService;

use App\Models\Lead;

class PrintService implements PrintContract
{
    private PrintContract $printContract;

    public function __construct(string $type)
    {
        switch ($type) {
            case 'project': {
                $this->printContract = new PrintProjectService();
                break;
            }

            default: {
                $this->printContract = new PrintPropertyService();
                break;
            }

        }
    }

    public function print(Lead $lead, array $data): void
    {
        $this->printContract->print($lead, $data);
    }
}
