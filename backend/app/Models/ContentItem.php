<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['section', 'slug', 'title', 'data', 'is_published', 'sort_order', 'created_by'])]
class ContentItem extends Model
{
    protected function casts(): array
    {
        return [
            'data' => 'array',
            'is_published' => 'boolean',
        ];
    }
}