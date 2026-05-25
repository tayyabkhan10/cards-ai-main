// "use client";

// import { useEffect, useState } from "react";
// import { CardTypeSelector, type CardType } from "@/components/CardTypeSelector";
// import { StyleSelector, type CardStyle } from "@/components/StyleSelector";
// import { ColorThemeSelector, type ColorTheme } from "@/components/ColorThemeSelector";
// import { CustomColorPicker } from "@/components/CustomColorPicker";
// import { CustomCardType, type ToneType } from "@/components/CustomCardType";
// import { CustomMessageText } from "@/components/CustomMessageText";
// import { PromptInput } from "@/components/PromptInput";
// import { CardPreview } from "@/components/CardPreview";
// import { ActionButtons } from "@/components/ActionButtons";
// import { Button } from "@/components/ui/button";
// import { Wand2 } from "lucide-react";
// import { RecipientNameInput } from "@/components/RecipientNameInput";
// import { composeImagePrompt } from "@/lib/prompt-composer";
// import { downloadBase64Image, downloadImage } from "@/lib/download-image";
// import { TemplateCardGenerator } from "@/components/TemplateCardGenerator";
// import { ModeSelector, type GeneratorMode } from "@/components/ModeSelector";
// import { Template } from "@/types/template";
// import { toast } from "sonner";
// import { generateCardFilename } from "@/lib/filename";

// export default function Page() {
//     const [mode, setMode] = useState<GeneratorMode>("template");
//     const [cardType, setCardType] = useState<CardType>("birthday");
//     const [style, setStyle] = useState<CardStyle>("modern");
//     const [colorTheme, setColorTheme] = useState<ColorTheme>("pastel");
//     const [prompt, setPrompt] = useState("");
//     const [isLoading, setIsLoading] = useState(false);
//     const [previewUrl, setPreviewUrl] = useState<string | undefined>(undefined);

//     // Custom color state
//     const [primaryColor, setPrimaryColor] = useState("#6D28D9");
//     const [secondaryColor, setSecondaryColor] = useState("#EC4899");
//     const [accentColor, setAccentColor] = useState("#F59E0B");

//     // Custom card type state
//     const [customCardTitle, setCustomCardTitle] = useState("");
//     const [customOccasion, setCustomOccasion] = useState("");
//     const [customTone, setCustomTone] = useState<ToneType>("friendly");

//     // Custom message state (available for all card types)
//     const [includeCustomMessage, setIncludeCustomMessage] = useState(false);
//     const [customMessageText, setCustomMessageText] = useState("");

//     const canGenerate = prompt.trim().length > 0;

//     const handleGenerate = async () => {
//         setIsLoading(true);

//         try {
//             const res = await fetch("/api/generate", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({
//                     cardType,
//                     recipientName,
//                     style,
//                     colorTheme,
//                     primaryColor,
//                     secondaryColor,
//                     accentColor,
//                     prompt,
//                     customCardTitle,
//                     customOccasion,
//                     tone: customTone,
//                     includeCustomMessage,
//                     customMessageText,
//                 }),
//             });

//             const data = await res.json();

//             if (!data.success) {
//                 toast.error("Generation failed!");
//                 throw new Error("Generation failed");
//             }

//             // ✅ FIX: read from data.card.imageUrl
//             setPreviewUrl(data.card.imageUrl);
//             toast.success("Card generated successfully!");
//         } catch (err) {
//             console.error(err);
//         } finally {
//             setIsLoading(false);
//         }
//     };



//     // const handleDownload = () => {
//     //     if (!previewUrl) return;
//     //     downloadBase64Image(previewUrl, "cards-ai.png");
//     //     toast.success("Image downloaded!");
//     // };
//     const handleDownload = (
//   imageUrl: string,
//   cardType: string,
//   recipientName: string
// ) => {
//     if (!previewUrl) return;
//   const filename = generateCardFilename(cardType, recipientName);
//   downloadImage(imageUrl, filename);
//         toast.success("Image downloaded!");

// };


//     const handleRegenerate = () => {
//         handleGenerate();
//     };

//     const handleReset = () => {
//         setCardType("birthday");
//         setStyle("modern");
//         setColorTheme("pastel");
//         setPrompt("");
//         setPreviewUrl(undefined);

//         setPrimaryColor("#6D28D9");
//         setSecondaryColor("#EC4899");
//         setAccentColor("#F59E0B");

//         setCustomCardTitle("");
//         setCustomOccasion("");
//         setCustomTone("friendly");

//         setIncludeCustomMessage(false);
//         setCustomMessageText("");
//     };

//     //   recipient name useState
//     const [recipientName, setRecipientName] = useState("");
//     const finalPrompt = composeImagePrompt({
//         cardType,
//         recipientName,
//         style,
//         colorTheme,
//         primaryColor,
//         secondaryColor,
//         accentColor,
//         prompt,
//         customCardTitle,
//         customOccasion,
//         tone: customTone,
//         includeCustomMessage,
//         customMessageText,
//     });

//     console.log(finalPrompt);

//     const [templates, setTemplates] = useState<Template[]>([]);
//     const [isLoadingTemplates, setIsLoadingTemplates] = useState(true);

//     useEffect(() => {
//         async function loadTemplates() {
//             try {
//                 const categories = ["birthday", "wedding", "anniversary", "invitation"];
//                 const results = await Promise.all(
//                     categories.map((c) =>
//                         fetch(`/api/templates?category=${c}`).then((res) => res.json())
//                     )
//                 );
//                 setTemplates(results.flat());
//             } catch (error) {
//                 console.error("Failed to load templates", error);
//             } finally {
//                 setIsLoadingTemplates(false);
//             }
//         }

//         loadTemplates();
//     }, []);


//     return (
//         <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
//             {/* Page Header */}
//             <div className="mb-6 text-center sm:mb-8">
//                 <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
//                     Generate Your Card
//                 </h1>
//                 <p className="mt-2 text-base text-muted-foreground sm:text-lg">
//                     Create beautiful greeting cards in seconds
//                 </p>
//             </div>

//             {/* Mode Toggle */}
//             <div className="mb-8">
//                 <ModeSelector mode={mode} onModeChange={setMode} />
//             </div>

//             {/* Template Mode */}
//             {mode === "template" && <TemplateCardGenerator templates={templates}
//                 isTempLoading={isLoadingTemplates} />}

//             {/* AI Generator Mode */}
//             {mode === "ai" && (
//                 <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
//                     {/* Left Column */}
//                     <div className="space-y-6">
//                         <div className="rounded-xl border bg-card p-5 shadow-card sm:p-6">
//                             <div className="space-y-6">
//                                 <CardTypeSelector
//                                     selected={cardType}
//                                     onSelect={setCardType}
//                                 />

//                                 {cardType === "custom" && (
//                                     <>
//                                         <div className="h-px bg-border" />
//                                         <CustomCardType
//                                             cardTitle={customCardTitle}
//                                             occasionDescription={customOccasion}
//                                             tone={customTone}
//                                             includeCustomMessage={includeCustomMessage}
//                                             onCardTitleChange={setCustomCardTitle}
//                                             onOccasionDescriptionChange={setCustomOccasion}
//                                             onToneChange={setCustomTone}
//                                             onIncludeCustomMessageChange={setIncludeCustomMessage}
//                                         />
//                                     </>
//                                 )}

//                                 <div className="h-px bg-border" />
//                                 <RecipientNameInput
//                                     value={recipientName}
//                                     onChange={setRecipientName}
//                                 />
//                                 <PromptInput
//                                     value={prompt}
//                                     onChange={setPrompt}
//                                 />

//                                 <div className="h-px bg-border" />

//                                 <CustomMessageText
//                                     enabled={includeCustomMessage}
//                                     message={customMessageText}
//                                     onToggle={setIncludeCustomMessage}
//                                     onMessageChange={setCustomMessageText}
//                                 />

//                                 <div className="h-px bg-border" />

//                                 <StyleSelector
//                                     selected={style}
//                                     onSelect={setStyle}
//                                 />

//                                 <div className="h-px bg-border" />

//                                 <ColorThemeSelector
//                                     selected={colorTheme}
//                                     onSelect={setColorTheme}
//                                 />

//                                 {colorTheme === "custom" && (
//                                     <>
//                                         <div className="h-px bg-border" />
//                                         <CustomColorPicker
//                                             primaryColor={primaryColor}
//                                             secondaryColor={secondaryColor}
//                                             accentColor={accentColor}
//                                             onPrimaryChange={setPrimaryColor}
//                                             onSecondaryChange={setSecondaryColor}
//                                             onAccentChange={setAccentColor}
//                                         />
//                                     </>
//                                 )}
//                             </div>
//                         </div>

//                         {/* Generate Button */}
//                         <Button
//                             variant="gradient"
//                             size="xl"
//                             className="w-full"
//                             disabled={!canGenerate || isLoading}
//                             onClick={handleGenerate}
//                         >
//                             <Wand2 className="h-5 w-5" />
//                             {isLoading ? "Generating..." : "Generate Card"}
//                         </Button>
//                     </div>

//                     {/* Right Column */}
//                     <div className="space-y-4">
//                         <div className="rounded-xl border bg-card p-5 shadow-card sm:p-6">
//                             <CardPreview
//                                 imageUrl={previewUrl}
//                                 isLoading={isLoading}
//                             />
//                         </div>

//                         <ActionButtons
//                             hasPreview={!!previewUrl}
//                             onDownload={() => handleDownload(
//                                 previewUrl || "",
//                                 cardType,
//                                 recipientName
//                             )}
//                             onRegenerate={handleRegenerate}
//                             onReset={handleReset}
//                         />
//                     </div>
//                 </div>
//             )}
//         </main>
//     )
// }












"use client";

import { useEffect, useState } from "react";
import { CardTypeSelector, type CardType } from "@/components/CardTypeSelector";
import { StyleSelector, type CardStyle } from "@/components/StyleSelector";
import { ColorThemeSelector, type ColorTheme } from "@/components/ColorThemeSelector";
import { CustomColorPicker } from "@/components/CustomColorPicker";
import { CustomCardType, type ToneType } from "@/components/CustomCardType";
import { CustomMessageText } from "@/components/CustomMessageText";
import { PromptInput } from "@/components/PromptInput";
import { CardPreview } from "@/components/CardPreview";
import { ActionButtons } from "@/components/ActionButtons";
import { Button } from "@/components/ui/button";
import { Wand2 } from "lucide-react";
import { RecipientNameInput } from "@/components/RecipientNameInput";
import { composeImagePrompt } from "@/lib/prompt-composer";
import { downloadBase64Image, downloadImage } from "@/lib/download-image";
import { TemplateCardGenerator } from "@/components/TemplateCardGenerator";
import { ModeSelector, type GeneratorMode } from "@/components/ModeSelector";
import { Template } from "@/types/template";
import { toast } from "sonner";
import { generateCardFilename } from "@/lib/filename";

export default function Page() {
    const [mode, setMode] = useState<GeneratorMode>("template");
    const [cardType, setCardType] = useState<CardType>("birthday");
    const [style, setStyle] = useState<CardStyle>("modern");
    const [colorTheme, setColorTheme] = useState<ColorTheme>("pastel");
    const [prompt, setPrompt] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | undefined>(undefined);

    // Custom color state
    const [primaryColor, setPrimaryColor] = useState("#6D28D9");
    const [secondaryColor, setSecondaryColor] = useState("#EC4899");
    const [accentColor, setAccentColor] = useState("#F59E0B");

    // Custom card type state
    const [customCardTitle, setCustomCardTitle] = useState("");
    const [customOccasion, setCustomOccasion] = useState("");
    const [customTone, setCustomTone] = useState<ToneType>("friendly");

    // Custom message state (available for all card types)
    const [includeCustomMessage, setIncludeCustomMessage] = useState(false);
    const [customMessageText, setCustomMessageText] = useState("");

    const canGenerate = prompt.trim().length > 0;

    const handleGenerate = async () => {
        setIsLoading(true);

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    cardType,
                    recipientName,
                    style,
                    colorTheme,
                    primaryColor,
                    secondaryColor,
                    accentColor,
                    prompt,
                    customCardTitle,
                    customOccasion,
                    tone: customTone,
                    includeCustomMessage,
                    customMessageText,
                }),
            });

            const data = await res.json();

            if (!data.success) {
                toast.error("Generation failed!");
                throw new Error("Generation failed");
            }

            // ✅ FIX: read from data.card.imageUrl
            setPreviewUrl(data.card.imageUrl);
            toast.success("Card generated successfully!");
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };



    // const handleDownload = () => {
    //     if (!previewUrl) return;
    //     downloadBase64Image(previewUrl, "cards-ai.png");
    //     toast.success("Image downloaded!");
    // };
    const handleDownload = (
  imageUrl: string,
  cardType: string,
  recipientName: string
) => {
    if (!previewUrl) return;
  const filename = generateCardFilename(cardType, recipientName);
  downloadImage(imageUrl, filename);
        toast.success("Image downloaded!");

};


    const handleRegenerate = () => {
        handleGenerate();
    };

    const handleReset = () => {
        setCardType("birthday");
        setStyle("modern");
        setColorTheme("pastel");
        setPrompt("");
        setPreviewUrl(undefined);

        setPrimaryColor("#6D28D9");
        setSecondaryColor("#EC4899");
        setAccentColor("#F59E0B");

        setCustomCardTitle("");
        setCustomOccasion("");
        setCustomTone("friendly");

        setIncludeCustomMessage(false);
        setCustomMessageText("");
    };

    //   recipient name useState
    const [recipientName, setRecipientName] = useState("");
    const finalPrompt = composeImagePrompt({
        cardType,
        recipientName,
        style,
        colorTheme,
        primaryColor,
        secondaryColor,
        accentColor,
        prompt,
        customCardTitle,
        customOccasion,
        tone: customTone,
        includeCustomMessage,
        customMessageText,
    });

    console.log(finalPrompt);

    const [templates, setTemplates] = useState<Template[]>([]);
    const [isLoadingTemplates, setIsLoadingTemplates] = useState(true);

    useEffect(() => {
        async function loadTemplates() {
            try {
                const categories = ["birthday", "wedding", "anniversary", "invitation"];
                const results = await Promise.all(
                    categories.map((c) =>
                        fetch(`/api/templates?category=${c}`).then((res) => res.json())
                    )
                );
                setTemplates(results.flat());
            } catch (error) {
                console.error("Failed to load templates", error);
            } finally {
                setIsLoadingTemplates(false);
            }
        }

        loadTemplates();
    }, []);


    return (
        <main className="min-h-screen bg-gradient-to-br from-purple-600 to-purple-400">
            {/* Ambient gradient background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
            </div>

            <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
                {/* Page Header */}
                <div className="mb-16 text-center">
                    <div className="inline-block mb-6">
                        <div className="flex items-center justify-center gap-3 px-5 py-3 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 backdrop-blur-xl">
                            <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"></div>
                            <span className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300">Premium AI Card Studio</span>
                        </div>
                    </div>
                    <h1 className="text-5xl sm:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-white mb-4">
                        Create Extraordinary
                    </h1>
                    <h1 className="text-5xl sm:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 mb-6">
                        Cards in Seconds
                    </h1>
                    <p className="text-md text-white max-w-2xl mx-auto leading-relaxed">
                        Elevate your greetings with AI-powered elegance. Premium designs crafted for those who demand excellence.
                    </p>
                </div>

                {/* Mode Toggle */}
                <div className="mb-16 flex justify-center">
                    <div className="inline-block p-2 rounded-2xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 backdrop-blur-xl shadow-2xl">
                        <ModeSelector mode={mode} onModeChange={setMode} />
                    </div>
                </div>

                {/* Template Mode */}
                {mode === "template" && <TemplateCardGenerator templates={templates}
                    isTempLoading={isLoadingTemplates} />}

                {/* AI Generator Mode */}
                {mode === "ai" && (
                    <div className="grid gap-10 lg:grid-cols-2">
                        {/* Left Column */}
                        <div className="space-y-6">
                            <div className="group rounded-3xl border border-purple-500/30 bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-8 backdrop-blur-2xl shadow-2xl hover:border-purple-500/50 hover:shadow-3xl transition-all duration-300">
                                <div className="space-y-8">
                                    {/* Card Type Section */}
                                    <div>
                                        <div className="flex items-center gap-3 mb-5">
                                            <div className="w-1.5 h-6 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                                            <h2 className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 uppercase tracking-widest">Card Type</h2>
                                        </div>
                                        <CardTypeSelector
                                            selected={cardType}
                                            onSelect={setCardType}
                                        />
                                    </div>

                                    {cardType === "custom" && (
                                        <>
                                            <div className="h-px bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-transparent" />
                                            <div>
                                                <div className="flex items-center gap-3 mb-5">
                                                    <div className="w-1.5 h-6 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                                                    <h2 className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 uppercase tracking-widest">Custom Details</h2>
                                                </div>
                                                <CustomCardType
                                                    cardTitle={customCardTitle}
                                                    occasionDescription={customOccasion}
                                                    tone={customTone}
                                                    includeCustomMessage={includeCustomMessage}
                                                    onCardTitleChange={setCustomCardTitle}
                                                    onOccasionDescriptionChange={setCustomOccasion}
                                                    onToneChange={setCustomTone}
                                                    onIncludeCustomMessageChange={setIncludeCustomMessage}
                                                />
                                            </div>
                                        </>
                                    )}

                                    <div className="h-px bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-transparent" />

                                    <div>
                                        <div className="flex items-center gap-3 mb-5">
                                            <div className="w-1.5 h-6 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                                            <h2 className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 uppercase tracking-widest">Recipient</h2>
                                        </div>
                                        <RecipientNameInput
                                            value={recipientName}
                                            onChange={setRecipientName}
                                        />
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-3 mb-5">
                                            <div className="w-1.5 h-6 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                                            <h2 className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 uppercase tracking-widest">Description</h2>
                                        </div>
                                        <PromptInput
                                            value={prompt}
                                            onChange={setPrompt}
                                        />
                                    </div>

                                    <div className="h-px bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-transparent" />

                                    <div>
                                        <div className="flex items-center gap-3 mb-5">
                                            <div className="w-1.5 h-6 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                                            <h2 className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 uppercase tracking-widest">Custom Message</h2>
                                        </div>
                                        <CustomMessageText
                                            enabled={includeCustomMessage}
                                            message={customMessageText}
                                            onToggle={setIncludeCustomMessage}
                                            onMessageChange={setCustomMessageText}
                                        />
                                    </div>

                                    <div className="h-px bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-transparent" />

                                    <div>
                                        <div className="flex items-center gap-3 mb-5">
                                            <div className="w-1.5 h-6 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                                            <h2 className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 uppercase tracking-widest">Style</h2>
                                        </div>
                                        <StyleSelector
                                            selected={style}
                                            onSelect={setStyle}
                                        />
                                    </div>

                                    <div className="h-px bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-transparent" />

                                    <div>
                                        <div className="flex items-center gap-3 mb-5">
                                            <div className="w-1.5 h-6 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                                            <h2 className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 uppercase tracking-widest">Theme</h2>
                                        </div>
                                        <ColorThemeSelector
                                            selected={colorTheme}
                                            onSelect={setColorTheme}
                                        />
                                    </div>

                                    {colorTheme === "custom" && (
                                        <>
                                            <div className="h-px bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-transparent" />
                                            <div>
                                                <div className="flex items-center gap-3 mb-5">
                                                    <div className="w-1.5 h-6 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                                                    <h2 className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 uppercase tracking-widest">Custom Colors</h2>
                                                </div>
                                                <CustomColorPicker
                                                    primaryColor={primaryColor}
                                                    secondaryColor={secondaryColor}
                                                    accentColor={accentColor}
                                                    onPrimaryChange={setPrimaryColor}
                                                    onSecondaryChange={setSecondaryColor}
                                                    onAccentChange={setAccentColor}
                                                />
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Generate Button */}
                            <Button
                                size="xl"
                                className="w-full relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:from-purple-500 hover:via-pink-500 hover:to-purple-500 text-white font-black text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-xl h-14 group border border-purple-400/50"
                                disabled={!canGenerate || isLoading}
                                onClick={handleGenerate}
                            >
                                <Wand2 className="h-6 w-6 group-hover:scale-110 transition-transform" />
                                <span className="ml-2">
                                    {isLoading ? "Creating Magic..." : "Generate Card"}
                                </span>
                            </Button>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            <div className="group rounded-3xl border border-purple-500/30 bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-8 backdrop-blur-2xl shadow-2xl hover:border-purple-500/50 hover:shadow-3xl transition-all duration-300 min-h-96">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-1.5 h-6 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                                    <h2 className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 uppercase tracking-widest">Live Preview</h2>
                                </div>
                                <CardPreview
                                    imageUrl={previewUrl}
                                    isLoading={isLoading}
                                />
                            </div>

                            <ActionButtons
                                hasPreview={!!previewUrl}
                                onDownload={() => handleDownload(
                                    previewUrl || "",
                                    cardType,
                                    recipientName
                                )}
                                onRegenerate={handleRegenerate}
                                onReset={handleReset}
                            />
                        </div>
                    </div>
                )}
            </div>
        </main>
    )
}
