# Narrated actions example plugin

Install this folder with Buzz's local plugin installer. It contains a manifest
and one self-contained JavaScript module, with no build step or network access.
It is not bundled or enabled by default. It requires the host's command
expansion and compact message presentation APIs.

Type `/me passes out` in a conversation or thread. The normal signed message
contains `Alex passes out` and `["treatment", "action"]`. Author names are frozen
in the prose at send time; the host's avatar and profile control still identify
the actual signer. Untagged historical `/me` messages remain ordinary text.
Edits change the complete sentence and preserve the original treatment.

Disabling the plugin restores the ordinary message row with readable text.
No relay or database migration is involved. This folder can be used as a
standalone plugin source when submitting a listing to `block/buzz-plugins`;
adding it to the app's default plugins requires a separate product decision.
