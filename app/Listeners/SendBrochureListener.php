<?php

namespace App\Listeners;

use App\Events\SendBrochureEvent;
use App\Mail\SendBrochureEmail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;

class SendBrochureListener
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(SendBrochureEvent $event): void
    {
        Mail::to($event->email)->send(new SendBrochureEmail($event->name, $event->property, $event->url, $event->type));
    }
}
