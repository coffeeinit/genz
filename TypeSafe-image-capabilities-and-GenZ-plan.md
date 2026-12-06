# TypeSafe image capabilities and GenZ Media plan

## Installation status

The `typesafe-ai` skill is installed project-scoped at `.agents/skills/typesafe-ai` using the `typesafe-ai/skills` repository. The installation completed with the recommended symlink method. The installed skill should be read before building or reviewing any TypeSafe integration.

## What is newly available

TypeSafe's Jev System One API can now accept images as part of the state, inside a question's instructions, or inside criteria for Choice, Noul, and other question types. Images are declared once in the request's top-level `assets` map and referenced by a short string wherever they are needed. The current image and Box documentation calls this "Dreamer-ready": it is intended for prototypes and exploration, not production-critical automation yet. [1]

The feature is opt-in. Every request containing an image or a Box question must include this HTTP header:

```http
TypeSafe-Danger-Zone-Images: true
```

Jev 1.13 and Jev 1.14 accept images. Box questions require Jev 1.14. Images can be uploaded through the Python or JavaScript SDK, or over HTTP as multipart form data. Multipart is recommended because base64 makes the image about one third larger and contributes to the 32 MiB request-body limit. [1]

A Box question returns one normalized bounding box with `top`, `bottom`, `left`, and `right` values from 0 to 1, plus a confidence value. The normalized coordinates work at any image size. Box always returns a box, even when the target is not present, so it should be paired with a Noul such as "Is the target visible in `photo`?" and the box should be ignored when the Noul is low. [2]

The request model is composable. The same image can be shared by several questions through state, while an image used by only one question can be placed directly in that question. A single request can combine image-aware Choice/Noul/Score questions and Box questions. [1] [2]

## Jev 1.14 release highlights

The v1.14 release added or exposed four relevant capabilities:

- Improved Jev 1.14 plus a `jev-preview` model for incremental improvements.
- Experimental composable image support in the existing System One request format.
- The new `box` question type for image localization.
- Optional longer context through `TypeSafe-Danger-Zone-Long-Context: true`.

The release notes emphasize that image, Box, and longer-context features are in the danger zone because the team does not yet recommend them for production use. They also note that multimodal questions can be weaker than pure-text questions, so decomposing a complex visual judgment into small atomic questions is important. [3]

## Best uses for the current GenZ Media project

### 1. Focal-point detection for responsive portfolio crops

This is the strongest first prototype for the existing website. Run a Box question such as “the main subject in `photo`” on each portfolio image, pair it with a Noul asking whether a clear main subject exists, and convert the normalized edges into CSS `object-position` or server-side crop metadata. Code should decide the final crop and keep a manual override for unusual images.

This could improve the existing desktop/mobile image tiles without adding visible UI or changing the site’s visual moodboard direction. It is especially useful for portrait subjects, wedding images, performers, and drone landscapes.

### 2. Internal portfolio tagging and service routing

Use a Choice question to classify an image into the existing service wall categories: `events`, `photo_film`, `drone`, `crew_gear`, `edit`, or `print`. Add a separate Noul for "Does this image belong to any of these service categories?" rather than relying on a `none` Choice option. Store the result as an internal tag, not as public truth until a person reviews it.

This can make old GenZ Media folders searchable and reduce the work of selecting images for a new client moodboard.

### 3. Accessibility and metadata review

Use image questions to flag whether an image clearly contains a person, an event crowd, a landscape, equipment, or a finished print. Let deterministic code turn those approved labels into alt-text candidates from controlled templates. Do not let the model invent names, locations, dates, or client claims. A human should approve the final alt text before publishing.

This is a good way to improve the existing portfolio's accessibility while preserving the concise, image-first design.

### 4. Creative archive curation

For past event and production folders, score each image on a small set of visible dimensions such as subject clarity, visual energy, and suitability as a hero image. Keep each dimension as its own question and let code combine the scores. A reviewer can then inspect the highest-ranked candidates for the next homepage refresh, Instagram reel, or proposal deck.

Do not ask Jev to choose the final business decision in one broad question. Ask observable visual judgments and keep the final selection logic in code.

### 5. Poster and brief triage for internal enquiries

If future enquiries include reference images or screenshots, use image-aware Choice/Noul questions to identify whether the attachment is an event poster, moodboard, venue reference, product image, or unrelated file. Route it to a human workflow. Treat this as an internal triage experiment and do not use it to make irreversible pricing, eligibility, or client decisions.

## Good uses for other existing projects

The same pattern can help with product-image QA, document-photo triage, visual search over a small candidate set, catalog tagging, and detecting the best crop region for cards or thumbnails. The common architecture is: retrieve or enumerate candidates in code, ask Jev for one observable typed judgment per question, then let deterministic code rank, route, crop, or request human review.

Avoid starting with open-ended image caption generation, identity recognition, safety-critical inspection, or a public workflow that silently rejects or accepts user content. The current docs explicitly describe images and Box as experimental.

## Safe implementation sequence

1. Build an offline evaluator over 20–50 representative GenZ images, including difficult images and negative cases.
2. Store the exact request payload and the human-reviewed expected result for every test image.
3. Start with tagging and focal-point detection, where a human can easily override the answer.
4. Keep the API key on a server or server-side job. Do not put `TYPESAFE_API_KEY` in the browser bundle.
5. Send the `TypeSafe-Danger-Zone-Images: true` header on every image/Box request.
6. Use a paired Noul for any Box target that may be absent, and tune confidence handling on your own images because the docs do not provide a universal Box threshold.
7. Only consider production automation after the evaluation shows stable behavior on held-out images and TypeSafe's image support is no longer marked experimental.

A minimal HTTP request shape looks like this; the API key should come from a server-side secret, not source code:

```bash
curl https://api.typesafe.ai/v1/systemone \
  -H "Authorization: Bearer $TYPESAFE_API_KEY" \
  -H "TypeSafe-Danger-Zone-Images: true" \
  -F 'request={
    "model": "jev-1.14.0",
    "state": {"photo": "portfolio-photo"},
    "assets": {"portfolio-photo": {"type": "image", "part": "photo-file"}},
    "questions": {
      "subject_visible": {"type": "noul", "instructions": "Is a clear main subject visible in `photo`?"},
      "subject_box": {"type": "box", "instructions": "the main subject in `photo`"}
    }
  };type=application/json' \
  -F 'photo-file=@portfolio.jpg;type=image/jpeg'
```

No live TypeSafe request was made because a `TYPESAFE_API_KEY` has not been provided. When ready, the key should be added through the project's secure secret workflow rather than pasted into chat or committed to the repository.

## References

[1]: https://docs.typesafe.ai/go/images.md "TypeSafe Images documentation"
[2]: https://docs.typesafe.ai/go/box.md "TypeSafe Box primitive documentation"
[3]: https://typesafe.ai/blog/jev-1-14 "Jev 1.14 release announcement"
