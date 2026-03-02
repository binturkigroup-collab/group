<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\URL;

class SendBrochureEmail extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
    public string $name;
    public string $property;
    public string $url;
    public string $type;
    public function __construct(string $name, string $property, string $url, string $type)
    {
        $this->name = $name;
        $this->property = $property;
        $this->url = $url;
        $this->type = $type;
    }

    public function build(): SendBrochureEmail
    {
        return $this
            ->subject('Send Brochure Email')
            ->markdown('emails.send-brochure')
            ->with([
                'name' => $this->name,
                'property' => $this->property,
                'downloadUrl' => $this->url,
                'type' => $this->type,
            ])
        ;
    }
}
