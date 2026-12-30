# ONYES AI — Product Roadmap

**Vision:** One AI. Endless Possibilities.

ONYES is planned as an all-in-one AI creation and understanding workspace. People should be able to describe an idea in everyday language, upload an image, or provide data and get help turning it into something useful: an answer, an identification, a design, a chart, a website, an app, a game, or a technical plan.

## Product areas

### 1. AI conversation
- Natural, fluid text conversations with context across a session.
- Clear explanations, brainstorming, writing, planning and problem-solving.
- Honest answers when information is uncertain.
- Voice input and spoken responses, with user controls for voice and playback.

### 2. ONYES Vision — image understanding and identification
- Let users upload an image or use a camera, with permission, to ask what it shows.
- Identify and explain common objects, animals, plants, appliances, tools, machines, vehicle components and other visible items.
- Describe visible features, likely functions, and safe, practical next steps.
- Show uncertainty and ask for a clearer image or more context when identification is unreliable.
- For possible diseases or medical conditions, provide general educational information about visible signs only; never present an image-based guess as a confirmed diagnosis. Encourage assessment by a qualified health professional, especially for concerning symptoms.
- For animal, plant, machine and appliance identification, avoid overconfident claims when the image is unclear or the subject may be hazardous.

### 3. ONYES Layer Explorer — see inside things
- Provide interactive, layered visual explanations of machines, vehicles, appliances, devices, buildings and other objects.
- Let users fade, hide, reveal, isolate or separate visual layers to explore internal components.
- Label parts and explain what each component does and how components connect.
- Offer exploded-view and cutaway-style visualizations, plus simplified 3D models where supported.
- Clearly distinguish educational concept models from exact manufacturer specifications or service manuals.
- Include safety warnings for high-voltage, pressurized, hot, moving or otherwise hazardous equipment; do not encourage unqualified repair or disassembly.

### 4. Image and design studio
- Generate images from text prompts.
- Edit and transform images supplied by the user.
- Create concept art, posters, logos, illustrations and design assets.
- Offer export options and clearly identify provider limitations.

### 5. Video studio
- Generate short video concepts and clips from prompts or images where a supported provider is available.
- Help plan scenes, scripts, storyboards and shot lists.
- Show generation progress and provider limits.

### 6. Game creator
- Help create 2D and 3D games from plain-language descriptions.
- Generate starter projects, scripts, game rules, levels, UI and asset prompts.
- Support Roblox Studio/Luau workflows and other engines such as Godot and Unity.
- Help users debug, test and iterate on projects.
- Provide downloadable project files when the platform can safely build them.
- Be clear that a complete game editor, multiplayer hosting, publishing and asset pipelines require separate integrations; ONYES should not claim to publish directly unless that capability is actually connected.

### 7. App and website builder
- Generate websites and web apps from descriptions.
- Create layouts, components, responsive styling and backend/API code.
- Help users preview, revise, debug and export project files.
- Explain setup and deployment in beginner-friendly steps.
- Add integrations only after their permissions and security have been designed.

### 8. Charts and data workspace
- Create charts from user-provided data or tables.
- Help clean, organize, summarize and explain datasets.
- Support common chart types such as bar, line, pie and scatter.
- Allow export of charts and data where supported.

### 9. Blueprint and technical design studio
- Help draft diagrams, floor-plan concepts, flowcharts, system architecture and technical schematics.
- Label dimensions, assumptions and units when supplied.
- Treat generated construction, electrical, structural and other safety-critical plans as conceptual drafts requiring qualified professional review—not certified engineering documents.

### 10. Research and productivity
- Research current information with sources when web access is available.
- Summarize uploaded documents and files.
- Help with presentations, reports, schedules and project planning.

## Build sequence

1. **Reliable foundation:** finish and test chat, add conversation handling, clear errors, rate limits and privacy protections.
2. **Website/app builder:** generate code projects and provide a preview/export workflow.
3. **Charts and diagrams:** create useful visuals from prompts and data.
4. **ONYES Vision MVP:** image upload, object/animal/appliance identification, clear confidence language and safe handling of possible medical questions.
5. **Layer Explorer MVP:** start with a small library of educational cutaway and exploded-view models before attempting general-purpose 3D reconstruction.
6. **Game creator:** start with guided Roblox/Luau and Godot project generation, then add project packaging and testing.
7. **Image Studio:** connect an image-generation/editing provider and add a clear usage experience.
8. **Voice:** add speech-to-text and text-to-speech with explicit microphone and playback controls.
9. **Video Studio:** integrate a suitable video provider when access, pricing and limits are understood.
10. **Accounts and project library:** save user projects securely, with deletion and privacy controls.

## Important product principles

- Do not expose provider API keys in browser code or public repositories.
- Use server-side integrations and keep provider credentials in environment variables.
- Show which tools are available, in development, or unavailable; never present a mock button as a working feature.
- Explain costs, quotas, data handling and provider requirements before a user starts a paid or limited generation.
- Ask before publishing, sending, deleting or otherwise taking consequential actions.
- Use age-appropriate safeguards and do not generate harmful, deceptive or unsafe instructions.
- Medical image understanding must be educational and cautious, not a substitute for professional diagnosis.
- Layer Explorer models must be labelled as illustrative unless verified against authoritative technical documentation.
- Generated blueprints and technical plans are drafts, not professional certification.
- Natural conversation should feel helpful and responsive, but ONYES must be transparent that it is AI and must not pretend to be a human.

## Current status

The repository currently contains an early Next.js chat interface and a server-side Gemini API route. The other product areas above are planned; they are not yet implemented or connected. The app has not been confirmed deployed.
