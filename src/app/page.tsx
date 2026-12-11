"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar,
  Refrigerator,
  ClipboardList,
  User,
  Plus,
  Search,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Sparkles,
  X,
  Upload,
  Trash2,
  RotateCcw,
  Camera,
  RefreshCw,
  Check,
} from "lucide-react";
import {
  INITIAL_FRIDGE_ITEMS,
  RECENT_ENTRIES,
  CATALOG_ITEMS,
  ALTERNATIVE_INGREDIENTS,
  RECIPES,
  INITIAL_WEEK_SCHEDULE,
  CATEGORY_WEEKLY_TARGETS,
  SUGGESTED_BASE_CATALOG,
  EXTRA_SUGGESTED_OPTIONS,
  SuggestedBaseItem,
  FridgeItem,
  CatalogItem,
  Recipe,
  StorageZone,
  DaySchedule,
} from "@/data/freshdateData";

type AppStage = "login" | "intro" | "onboarding" | "main";
type ActiveTab = "week" | "fridge" | "list" | "me";
type ImportScreen = "closed" | "hub" | "scan" | "manual";
type WeekSubScreen = "overview" | "recipes" | "details";
type MeSubScreen = "menu" | "profile_view";

const IOS_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

// ============================================================================
// MINIMALIST EDITORIAL DESIGN SYSTEM (Pure White Canvas, Borderless Tonal Hierarchy)
// ============================================================================
const FRIDGE_FRAME_CLS = "space-y-3.5 flex-1 flex flex-col";
const CONTEXT_BAR_CLS = "bg-[#F6F7F5] rounded-[18px] px-4 py-3";
const CARD_CLS = "bg-[#F6F7F5] rounded-[22px] p-4 relative";
const TILE_CLS = "bg-white rounded-[16px]";

// 2. Editorial Typography Hierarchy (Crisp upright geometric display titles)
const T_PAGE_TITLE =
  "font-display-title text-[25px] font-bold not-italic text-[#141715] tracking-[-0.025em] leading-tight";
const T_TAB_TITLE =
  "font-display-title text-[26px] font-extrabold not-italic text-[#141715] tracking-[-0.03em] leading-tight";
const T_CARD_TITLE =
  "text-[15px] font-semibold text-[#141715] tracking-[-0.01em]";
const T_ITEM_NAME = "text-[14px] font-semibold text-[#141715]";
const T_META = "text-[12px] font-normal text-[#8D928B]";

// 3. Minimalist Unified Button System (Unpressed buttons are never black; pressed/selected states turn charcoal)
const BTN_PRIMARY =
  "bg-[#F3F4F1] hover:bg-[#EAECE7] active:bg-[#181B19] active:text-white active:scale-[0.98] text-[#141715] font-semibold text-[14px] rounded-full px-6 py-3.5 transition cursor-pointer inline-flex items-center justify-center gap-2";
const BTN_SECONDARY =
  "bg-[#F3F4F1] hover:bg-[#EAECE7] active:bg-[#181B19] active:text-white active:scale-[0.98] text-[#141715] font-semibold text-[14px] rounded-full px-6 py-3.5 transition cursor-pointer inline-flex items-center justify-center gap-2";
const BTN_PILL_ACTIVE =
  "bg-white hover:bg-[#FAFBF9] active:scale-95 text-[#141715] font-semibold text-[12px] rounded-full px-3.5 py-1.5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] transition cursor-pointer inline-flex items-center justify-center gap-1.5";
const BTN_PILL_DARK =
  "bg-[#181B19] hover:bg-[#2A2F2C] active:scale-95 text-white font-semibold text-[12px] rounded-full px-3.5 py-1.5 transition cursor-pointer inline-flex items-center justify-center gap-1.5";
const BTN_STEPPER =
  "w-6 h-6 rounded-full hover:bg-[#F3F4F1] active:scale-90 text-[#141715] font-semibold text-[13px] flex items-center justify-center transition cursor-pointer";
const BTN_ICON_CIRCLE =
  "w-9 h-9 rounded-full bg-[#F4F5F3] hover:bg-[#EAECE7] active:scale-90 text-[#141715] flex items-center justify-center transition cursor-pointer";

export default function FreshDateApp() {
  // =========================================================================
  // 1. AUTH & ONBOARDING FLOW
  // =========================================================================
  const [appStage, setAppStage] = useState<AppStage>("login");
  const [userEmail, setUserEmail] = useState("freshie@freshdate.app");
  const [showEmailLoginSheet, setShowEmailLoginSheet] = useState(false);
  const [heroEmojiIdx, setHeroEmojiIdx] = useState(0);
  const HERO_EMOJIS = ["🥦", "🍓", "🥑", "🥐", "🍑"] as const;

  const [weightKg, setWeightKg] = useState(65);
  const [dinersCount, setDinersCount] = useState(1);

  const [avoidFoods, setAvoidFoods] = useState("None");
  const [customAvoidFoods, setCustomAvoidFoods] = useState("");

  const [allergens, setAllergens] = useState("None");
  const [customAllergens, setCustomAllergens] = useState("");

  const [flavorPref, setFlavorPref] = useState("Regular");
  const [customFlavorPref, setCustomFlavorPref] = useState("");

  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [reminderDaysChoice, setReminderDaysChoice] = useState("2");
  const [customReminderDays, setCustomReminderDays] = useState("4");

  const [openDropdownKey, setOpenDropdownKey] = useState<
    "avoid" | "allergens" | "flavor" | "reminder" | null
  >(null);

  const effectiveAvoidFoods =
    avoidFoods === "Other" ? customAvoidFoods.trim() || "Custom" : avoidFoods;
  const effectiveAllergens =
    allergens === "Other" ? customAllergens.trim() || "Custom" : allergens;
  const effectiveFlavorPref =
    flavorPref === "Other" ? customFlavorPref.trim() || "Custom" : flavorPref;
  const effectiveReminderDays =
    reminderDaysChoice === "Other"
      ? Math.max(1, Number(customReminderDays) || 4)
      : Number(reminderDaysChoice);

  // =========================================================================
  // 2. MAIN TABS & SUB-SCREENS
  // =========================================================================
  const [activeTab, setActiveTab] = useState<ActiveTab>("week");

  const [fridgeItems, setFridgeItems] =
    useState<FridgeItem[]>(INITIAL_FRIDGE_ITEMS);
  const [editingFridgeItem, setEditingFridgeItem] =
    useState<FridgeItem | null>(null);
  const [collapsedFridgeZones, setCollapsedFridgeZones] = useState<{
    refrigerated: boolean;
    frozen: boolean;
  }>({
    refrigerated: false,
    frozen: false,
  });

  // Import Flow State
  const [importScreen, setImportScreen] = useState<ImportScreen>("closed");
  const [cameraMode, setCameraMode] = useState<"scan" | "photo">("scan");
  const [manualCategory, setManualCategory] = useState<
    "All" | "Staples" | "Produce" | "Protein"
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [defaultZoneFilter, setDefaultZoneFilter] =
    useState<StorageZone>("refrigerated");

  const [selectedCatalogItem, setSelectedCatalogItem] =
    useState<CatalogItem | null>(null);
  const [draftServings, setDraftServings] = useState(1);
  const [draftZone, setDraftZone] = useState<StorageZone>("refrigerated");
  const [draftShelfLife, setDraftShelfLife] = useState(5);

  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([]);
  const [cameraFacing, setCameraFacing] = useState<"environment" | "user">(
    "environment"
  );
  const [cameraStatus, setCameraStatus] = useState<
    "idle" | "starting" | "live" | "unavailable"
  >("idle");
  const [cameraErrorMsg, setCameraErrorMsg] = useState<string | null>(null);
  const [shutterFlash, setShutterFlash] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nativeCameraInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Real Mobile Camera Stream Lifecycle (WebRTC rear/front camera)
  useEffect(() => {
    const stopStream = () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };

    if (importScreen !== "scan") {
      stopStream();
      setCameraStatus("idle");
      setCameraErrorMsg(null);
      return;
    }

    let cancelled = false;

    const startCamera = async () => {
      setCameraStatus("starting");
      setCameraErrorMsg(null);

      if (
        typeof navigator === "undefined" ||
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        if (!cancelled) {
          setCameraStatus("unavailable");
          setCameraErrorMsg(
            "Live preview requires HTTPS. Tap the shutter below to open your phone's real camera."
          );
        }
        return;
      }

      try {
        stopStream();
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: cameraFacing },
            width: { ideal: 1280 },
            height: { ideal: 1280 },
          },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        setCameraStatus("live");
      } catch {
        if (!cancelled) {
          setCameraStatus("unavailable");
          setCameraErrorMsg(
            "Tap the shutter button below to capture with your phone's native camera."
          );
        }
      }
    };

    startCamera();

    return () => {
      cancelled = true;
      stopStream();
    };
  }, [importScreen, cameraFacing]);

  // =========================================================================
  // 3. MY WEEK & RECIPES STATE
  // =========================================================================
  const [weekSubScreen, setWeekSubScreen] = useState<WeekSubScreen>("overview");
  const [calendarRange, setCalendarRange] = useState<"week" | "month">("week");
  const [weekSchedule, setWeekSchedule] = useState<DaySchedule[]>(
    INITIAL_WEEK_SCHEDULE
  );
  const [selectedDate, setSelectedDate] = useState("01");

  const [expandedMeal, setExpandedMeal] = useState<
    "Breakfast" | "Lunch" | "Dinner" | null
  >(null);
  const [recipeMealFilter, setRecipeMealFilter] = useState<
    "Breakfast" | "Lunch" | "Dinner"
  >("Breakfast");

  const [showRecipeMealMenu, setShowRecipeMealMenu] = useState(false);
  const [activeRecipe, setActiveRecipe] = useState<Recipe>(RECIPES[0]);
  const [dismissedRecipeIds, setDismissedRecipeIds] = useState<string[]>([]);
  const recipeDraggedRef = useRef(false);

  const [excludedIngredientIds, setExcludedIngredientIds] = useState<string[]>(
    []
  );
  const [addedOtherIngredients, setAddedOtherIngredients] = useState<
    { id: string; name: string; emoji: string; servingsUsed: number }[]
  >([]);
  const [showOtherIngredientModal, setShowOtherIngredientModal] =
    useState(false);
  const [customOtherIngName, setCustomOtherIngName] = useState("");

  const [draggingIngredientId, setDraggingIngredientId] = useState<
    string | null
  >(null);
  const [isOverTrashZone, setIsOverTrashZone] = useState(false);
  const trashZoneRef = useRef<HTMLDivElement | null>(null);

  // =========================================================================
  // 4. SUGGESTED LIST DYNAMIC STATE
  // =========================================================================
  const [suggestedDeltaMap, setSuggestedDeltaMap] = useState<
    Record<string, number>
  >({});
  const [suggestedCheckedMap, setSuggestedCheckedMap] = useState<
    Record<string, boolean>
  >({});
  const [customSuggestedItems, setCustomSuggestedItems] = useState<
    SuggestedBaseItem[]
  >([]);
  const [addToListOpen, setAddToListOpen] = useState(false);
  const [addToListCategory, setAddToListCategory] = useState<
    "All" | "Staples" | "Produce" | "Protein" | "Drinks & Condiments"
  >("All");
  const [addToListSearch, setAddToListSearch] = useState("");
  const [manualCategoryCollapse, setManualCategoryCollapse] = useState<
    Record<string, boolean>
  >({});

  // Me State
  const [meSubScreen, setMeSubScreen] = useState<MeSubScreen>("menu");

  const notify = (_msg: string) => {
    // Silent: direct inline UI state changes replace blocking top toast banners
  };

  // =========================================================================
  // COMPUTED DATA
  // =========================================================================
  const refrigeratedItems = useMemo(
    () =>
      fridgeItems
        .filter((i) => i.zone === "refrigerated")
        .sort((a, b) => a.daysLeft - b.daysLeft),
    [fridgeItems]
  );

  const frozenItems = useMemo(
    () =>
      fridgeItems
        .filter((i) => i.zone === "frozen")
        .sort((a, b) => a.daysLeft - b.daysLeft),
    [fridgeItems]
  );

  const urgentCount = useMemo(
    () =>
      fridgeItems.filter((i) => i.daysLeft <= effectiveReminderDays).length,
    [fridgeItems, effectiveReminderDays]
  );

  const visibleCalendarDays = useMemo(
    () =>
      calendarRange === "week"
        ? weekSchedule.slice(0, 7)
        : weekSchedule.slice(0, 31),
    [weekSchedule, calendarRange]
  );

  const totalAbsencesCount = useMemo(() => {
    let count = 0;
    visibleCalendarDays.forEach((day) => {
      (["Breakfast", "Lunch", "Dinner"] as const).forEach((m) => {
        if (day.meals[m].status === "dining_out") count++;
      });
    });
    return count;
  }, [visibleCalendarDays]);

  const weeklyAbsencesCount = useMemo(() => {
    let count = 0;
    weekSchedule.slice(0, 7).forEach((day) => {
      (["Breakfast", "Lunch", "Dinner"] as const).forEach((m) => {
        if (day.meals[m].status === "dining_out") count++;
      });
    });
    return count;
  }, [weekSchedule]);

  const currentDaySchedule = useMemo(
    () =>
      weekSchedule.find((d) => d.date === selectedDate) || weekSchedule[0],
    [weekSchedule, selectedDate]
  );

  const filteredCatalog = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => {
      const matchesCat =
        manualCategory === "All" || item.category === manualCategory;
      const matchesSearch =
        !searchQuery.trim() ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [manualCategory, searchQuery]);

  const recipesForCurrentMeal = useMemo(() => {
    return RECIPES.filter(
      (r) =>
        r.mealType === recipeMealFilter && !dismissedRecipeIds.includes(r.id)
    );
  }, [recipeMealFilter, dismissedRecipeIds]);

  const visibleIngredientsInRecipes = useMemo(() => {
    const map = new Map<
      string,
      { id: string; name: string; emoji: string; servingsUsed: number }
    >();
    recipesForCurrentMeal.forEach((r) => {
      r.ingredients.forEach((ing) => {
        if (!excludedIngredientIds.includes(ing.id) && !map.has(ing.id)) {
          map.set(ing.id, ing);
        }
      });
    });
    addedOtherIngredients.forEach((otherIng) => {
      if (
        !excludedIngredientIds.includes(otherIng.id) &&
        !map.has(otherIng.id)
      ) {
        map.set(otherIng.id, otherIng);
      }
    });
    return Array.from(map.values());
  }, [recipesForCurrentMeal, excludedIngredientIds, addedOtherIngredients]);

  const getCategoryDynamicQuota = (
    category: "Staples" | "Produce" | "Protein" | "Drinks & Condiments"
  ) => {
    const homeMealRatio = Math.max(0.35, (21 - weeklyAbsencesCount) / 21);
    const weightFactor = Math.max(0.85, Math.min(1.25, weightKg / 65));

    const categoryTarget = Math.round(
      CATEGORY_WEEKLY_TARGETS[category] *
        dinersCount *
        homeMealRatio *
        weightFactor
    );

    const totalInFridge = fridgeItems
      .filter((f) => f.category === category)
      .reduce((sum, f) => sum + f.servings, 0);

    const netToBuy = Math.max(0, categoryTarget - totalInFridge);

    if (netToBuy === 0) {
      return {
        categoryTarget,
        netToBuy: 0,
        quotaText: "",
        totalInFridge,
      };
    }

    if (category === "Drinks & Condiments") {
      return {
        categoryTarget,
        netToBuy,
        quotaText: `${netToBuy} bottle${netToBuy === 1 ? "" : "s"}`,
        totalInFridge,
      };
    }

    return {
      categoryTarget,
      netToBuy,
      quotaText: `${netToBuy}–${netToBuy + 1} srv`,
      totalInFridge,
    };
  };

  const dynamicSuggestedList = useMemo(() => {
    const mergedCatalog = [...SUGGESTED_BASE_CATALOG, ...customSuggestedItems];
    return mergedCatalog
      .map((baseItem) => {
        const inFridgeServings = fridgeItems
          .filter(
            (f) =>
              f.id.toLowerCase().includes(baseItem.fridgeMatchKey) ||
              f.name
                .toLowerCase()
                .includes(baseItem.name.toLowerCase().split(" ").pop() || "")
          )
          .reduce((sum, f) => sum + f.servings, 0);

        const isCustomOrChecked =
          customSuggestedItems.some((c) => c.id === baseItem.id) ||
          Boolean(suggestedCheckedMap[baseItem.id]);
        const baseNeed =
          !isCustomOrChecked && inFridgeServings >= 2
            ? 0
            : baseItem.defaultBuyServings;
        const userDelta = suggestedDeltaMap[baseItem.id] || 0;
        const finalServings = Math.max(0, baseNeed + userDelta);

        return {
          ...baseItem,
          inFridgeServings,
          servings: finalServings,
          checked:
            suggestedCheckedMap[baseItem.id] !== undefined
              ? suggestedCheckedMap[baseItem.id] && finalServings > 0
              : false,
        };
      })
      .filter((item) => item.servings > 0);
  }, [
    fridgeItems,
    suggestedDeltaMap,
    suggestedCheckedMap,
    customSuggestedItems,
  ]);

  const filteredAddToListCatalog = useMemo(() => {
    const allOptions = [
      ...SUGGESTED_BASE_CATALOG,
      ...EXTRA_SUGGESTED_OPTIONS,
      ...customSuggestedItems.filter(
        (c) =>
          !SUGGESTED_BASE_CATALOG.some((b) => b.id === c.id) &&
          !EXTRA_SUGGESTED_OPTIONS.some((e) => e.id === c.id)
      ),
    ];
    return allOptions.filter((item) => {
      const matchesCat =
        addToListCategory === "All" || item.category === addToListCategory;
      const matchesSearch =
        !addToListSearch.trim() ||
        item.name.toLowerCase().includes(addToListSearch.trim().toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [addToListCategory, addToListSearch, customSuggestedItems]);

  const handleToggleAddToListItem = (option: SuggestedBaseItem) => {
    const alreadyInCarousel =
      SUGGESTED_BASE_CATALOG.some((b) => b.id === option.id) ||
      customSuggestedItems.some((c) => c.id === option.id);

    if (!alreadyInCarousel) {
      setCustomSuggestedItems((prev) => [...prev, option]);
      setSuggestedCheckedMap((prev) => ({ ...prev, [option.id]: true }));
      setManualCategoryCollapse((prev) => ({
        ...prev,
        [option.category]: false,
      }));
      return;
    }

    const currentlyChecked = Boolean(suggestedCheckedMap[option.id]);
    setSuggestedCheckedMap((prev) => ({
      ...prev,
      [option.id]: !currentlyChecked,
    }));
    if (!currentlyChecked) {
      setManualCategoryCollapse((prev) => ({
        ...prev,
        [option.category]: false,
      }));
    }
  };

  const handleCreateCustomListItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = addToListSearch.trim();
    if (!trimmed) return;
    const targetCategory =
      addToListCategory === "All" ? "Produce" : addToListCategory;
    const defaultEmoji =
      targetCategory === "Staples"
        ? "🥖"
        : targetCategory === "Produce"
        ? "🥬"
        : targetCategory === "Protein"
        ? "🍗"
        : "🧃";
    const newItem: SuggestedBaseItem = {
      id: `custom-sug-${Date.now()}`,
      name: trimmed,
      fridgeMatchKey: trimmed.toLowerCase(),
      category: targetCategory,
      emoji: defaultEmoji,
      recommendedZone: "refrigerated",
      shelfLifeDays: 7,
      defaultBuyServings: 1,
      unit: targetCategory === "Drinks & Condiments" ? "bottle" : "serving",
    };
    setCustomSuggestedItems((prev) => [...prev, newItem]);
    setSuggestedCheckedMap((prev) => ({ ...prev, [newItem.id]: true }));
    setManualCategoryCollapse((prev) => ({
      ...prev,
      [targetCategory]: false,
    }));
    setAddToListSearch("");
  };

  // =========================================================================
  // HANDLERS
  // =========================================================================
  const adjustFridgeServings = (
    id: string,
    delta: number,
    e?: React.MouseEvent
  ) => {
    if (e) e.stopPropagation();
    setFridgeItems((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const nextServings = item.servings + delta;
          if (nextServings <= 0) {
            notify(`Finished ${item.name} — Suggested List updated`);
            if (editingFridgeItem?.id === id) setEditingFridgeItem(null);
            return null;
          }
          notify(`${item.name}: ${nextServings} left`);
          return { ...item, servings: nextServings };
        })
        .filter(Boolean) as FridgeItem[]
    );
  };

  const toggleFridgeItemZone = (id: string) => {
    setFridgeItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const toFreezer = item.zone === "refrigerated";
        const nextZone: StorageZone = toFreezer ? "frozen" : "refrigerated";
        const nextDays = toFreezer
          ? item.frozenShelfLifeDays
          : item.shelfLifeDays;
        notify(
          `Moved ${item.name} to ${
            toFreezer ? "Frozen" : "Refrigerated"
          } (${nextDays}d)`
        );
        const updated = { ...item, zone: nextZone, daysLeft: nextDays };
        setEditingFridgeItem(updated);
        return updated;
      })
    );
  };

  const openFoodInfoSheet = (
    item: CatalogItem,
    overrideZone?: StorageZone
  ) => {
    const zone = overrideZone || item.recommendedZone;
    setSelectedCatalogItem(item);
    setDraftServings(1);
    setDraftZone(zone);
    setDraftShelfLife(
      zone === "refrigerated"
        ? item.defaultShelfLifeRefrigerated
        : item.defaultShelfLifeFrozen
    );
  };

  const confirmAddCatalogItem = () => {
    if (!selectedCatalogItem) return;
    setFridgeItems((prev) => {
      const existingIdx = prev.findIndex(
        (f) =>
          f.name.toLowerCase() === selectedCatalogItem.name.toLowerCase() &&
          f.zone === draftZone
      );
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx] = {
          ...copy[existingIdx],
          servings: copy[existingIdx].servings + draftServings,
        };
        return copy;
      }
      const newItem: FridgeItem = {
        id: `item-${Date.now()}`,
        name: selectedCatalogItem.name,
        category: selectedCatalogItem.category,
        emoji: selectedCatalogItem.emoji,
        zone: draftZone,
        servings: draftServings,
        daysLeft: draftShelfLife,
        shelfLifeDays: selectedCatalogItem.defaultShelfLifeRefrigerated,
        frozenShelfLifeDays: selectedCatalogItem.defaultShelfLifeFrozen,
        dateAdded: selectedCatalogItem.dateAdded,
        expirationDate: selectedCatalogItem.expirationDate,
        storageTip: selectedCatalogItem.storageGuide,
      };
      return [newItem, ...prev];
    });

    setSelectedCatalogItem(null);
    setUploadedPhotoUrl(null);
    setImportScreen("closed");
    if (activeTab !== "list") {
      setActiveTab("fridge");
    }
    notify(`Added ${draftServings}x ${selectedCatalogItem.name}`);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedPhotoUrl(url);
    setCapturedPhotos((prev) => [url, ...prev].slice(0, 8));
    const recognizedItem =
      cameraMode === "scan" ? RECENT_ENTRIES[0] : CATALOG_ITEMS[1];
    notify(`Photo captured · Detected ${recognizedItem.name}`);
    openFoodInfoSheet(recognizedItem);
    e.target.value = "";
  };

  const handleCaptureRealPhoto = () => {
    if (
      cameraStatus === "live" &&
      videoRef.current &&
      canvasRef.current &&
      videoRef.current.videoWidth > 0
    ) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.88);
        setShutterFlash(true);
        setTimeout(() => setShutterFlash(false), 180);
        setUploadedPhotoUrl(dataUrl);
        setCapturedPhotos((prev) => [dataUrl, ...prev].slice(0, 8));
        const recognizedItem =
          cameraMode === "scan" ? RECENT_ENTRIES[0] : CATALOG_ITEMS[1];
        notify(`Captured · Detected ${recognizedItem.name}`);
        openFoodInfoSheet(recognizedItem);
        return;
      }
    }
    // Fallback to native iOS / Android camera capture when WebRTC live stream is unavailable
    nativeCameraInputRef.current?.click();
  };

  const toggleMealAbsence = (
    date: string,
    mealType: "Breakfast" | "Lunch" | "Dinner",
    e?: React.MouseEvent
  ) => {
    if (e) e.stopPropagation();
    const targetDay = weekSchedule.find((d) => d.date === date);
    const willBeOut = targetDay?.meals[mealType].status !== "dining_out";
    if (willBeOut) {
      setExpandedMeal((curr) => (curr === mealType ? null : curr));
    }
    setWeekSchedule((prev) =>
      prev.map((day) => {
        if (day.date !== date) return day;
        const slot = day.meals[mealType];
        const nextStatus =
          slot.status === "dining_out" ? "planned" : "dining_out";
        return {
          ...day,
          meals: {
            ...day.meals,
            [mealType]: { ...slot, status: nextStatus },
          },
        };
      })
    );
  };

  const dismissRecipe = (recipe: Recipe) => {
    setDismissedRecipeIds((prev) =>
      prev.includes(recipe.id) ? prev : [...prev, recipe.id]
    );
    notify(`Removed "${recipe.title}"`);
  };

  const handleImportSchedule = () => {
    let synced = false;
    setWeekSchedule((prev) =>
      prev.map((day) => {
        if (synced || day.date !== selectedDate) return day;
        for (const m of ["Dinner", "Lunch", "Breakfast"] as const) {
          if (day.meals[m].status !== "dining_out") {
            synced = true;
            return {
              ...day,
              meals: {
                ...day.meals,
                [m]: { ...day.meals[m], status: "dining_out" },
              },
            };
          }
        }
        return day;
      })
    );
    notify("Synced schedule: +1 meal out");
  };

  const excludeIngredientById = (ingId: string) => {
    const target = visibleIngredientsInRecipes.find((i) => i.id === ingId);
    setExcludedIngredientIds((prev) =>
      prev.includes(ingId) ? prev : [...prev, ingId]
    );
    setDraggingIngredientId(null);
    setIsOverTrashZone(false);
    if (target) {
      notify(`Removed "${target.name}"`);
    }
  };

  const handleSelectOtherIngredient = (ing: {
    id: string;
    name: string;
    emoji: string;
    servingsUsed: number;
  }) => {
    setExcludedIngredientIds((prev) => prev.filter((id) => id !== ing.id));
    setAddedOtherIngredients((prev) =>
      prev.some((i) => i.id === ing.id) ? prev : [...prev, ing]
    );
    setShowOtherIngredientModal(false);
    notify(`Added "${ing.name}"`);
  };

  const handleAddCustomOtherIngredient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customOtherIngName.trim()) return;
    const newIng = {
      id: `other-${Date.now()}`,
      name: customOtherIngName.trim(),
      emoji: "🥘",
      servingsUsed: 1,
    };
    setAddedOtherIngredients((prev) => [...prev, newIng]);
    setCustomOtherIngName("");
    setShowOtherIngredientModal(false);
    notify(`Added "${newIng.name}"`);
  };

  const handleTouchEndIngredient = (
    e: React.TouchEvent,
    ingId: string
  ) => {
    const touch = e.changedTouches[0];
    if (touch && trashZoneRef.current) {
      const rect = trashZoneRef.current.getBoundingClientRect();
      if (
        touch.clientY >= rect.top - 24 &&
        touch.clientY <= rect.bottom + 24 &&
        touch.clientX >= rect.left - 24 &&
        touch.clientX <= rect.right + 24
      ) {
        excludeIngredientById(ingId);
        return;
      }
    }
    setDraggingIngredientId(null);
    setIsOverTrashZone(false);
  };

  const handleTouchMoveIngredient = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (touch && trashZoneRef.current) {
      const rect = trashZoneRef.current.getBoundingClientRect();
      const inside =
        touch.clientY >= rect.top - 24 &&
        touch.clientY <= rect.bottom + 24 &&
        touch.clientX >= rect.left - 24 &&
        touch.clientX <= rect.right + 24;
      setIsOverTrashZone(inside);
    }
  };

  const adjustSuggestedServings = (id: string, delta: number) => {
    setSuggestedDeltaMap((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + delta,
    }));
  };

  const toggleSuggestedCheck = (id: string, currentChecked: boolean) => {
    setSuggestedCheckedMap((prev) => ({
      ...prev,
      [id]: !currentChecked,
    }));
  };

  const importCheckedToFridge = () => {
    const checked = dynamicSuggestedList.filter(
      (i) => i.checked && i.servings > 0
    );
    if (checked.length === 0) {
      notify("Select items to import first");
      return;
    }

    setFridgeItems((prev) => {
      const next = [...prev];
      checked.forEach((it, idx) => {
        const matchIdx = next.findIndex(
          (f) =>
            f.id.toLowerCase().includes(it.fridgeMatchKey) ||
            f.name.toLowerCase() === it.name.toLowerCase()
        );
        if (matchIdx > -1) {
          next[matchIdx] = {
            ...next[matchIdx],
            servings: next[matchIdx].servings + it.servings,
          };
        } else {
          next.unshift({
            id: `bought-${Date.now()}-${idx}`,
            name: it.name,
            category: it.category,
            emoji: it.emoji,
            zone: it.recommendedZone,
            servings: it.servings,
            daysLeft: it.shelfLifeDays,
            shelfLifeDays: it.shelfLifeDays,
            frozenShelfLifeDays: 90,
            dateAdded: "25-12-01",
            expirationDate: "25-12-08",
            storageTip: "Keep sealed at recommended temperature.",
          });
        }
      });
      return next;
    });

    setSuggestedDeltaMap({});
    setManualCategoryCollapse({});
    setActiveTab("fridge");
    notify(`Added ${checked.length} items to My Fridge`);
  };

  // Clean Minimalist Freshness Visuals (Reference-inspired urgency cue)
  const getFreshnessVisuals = (item: FridgeItem) => {
    const isUrgent = item.daysLeft <= effectiveReminderDays;
    const isCritical = item.daysLeft <= 1;
    const label =
      item.daysLeft >= 7 && item.daysLeft % 7 === 0 && item.daysLeft <= 28
        ? `${item.daysLeft / 7}w`
        : `${item.daysLeft}d`;

    return {
      isUrgent,
      isCritical,
      label,
      textColor: isCritical
        ? "text-[#D6453A]"
        : isUrgent
        ? "text-[#141715]"
        : "text-[#5C615B]",
    };
  };

  // Minimalist Vernier Caliper Weight Scale
  const renderVernierWeightCard = (readOnly?: boolean) => {
    const ticks = Array.from({ length: 41 }, (_, i) => 50 + i);
    return (
      <div className={`${CARD_CLS} space-y-3`}>
        <div className="flex items-baseline justify-between">
          <span className={T_CARD_TITLE}>Current Weight</span>
          <span className="text-[20px] font-bold text-[#141715] tracking-tight">
            {weightKg} <span className="text-[12px] font-medium text-[#8D928B]">kg</span>
          </span>
        </div>

        <div className="bg-white rounded-[16px] px-3.5 pt-3.5 pb-3">
          <div className="flex items-end justify-between h-5">
            {ticks.map((val) => {
              const isMajor = val % 5 === 0;
              const isSelected = val === weightKg;
              return (
                <div
                  key={val}
                  className="flex flex-col items-center justify-end h-full"
                >
                  <div
                    className={`rounded-full transition-all duration-150 ${
                      isSelected
                        ? "w-[2.5px] h-5 bg-[#141715]"
                        : isMajor
                        ? "w-[1.5px] h-3.5 bg-[#141715]/40"
                        : "w-[1px] h-2 bg-[#D6D9D3]"
                    }`}
                  />
                </div>
              );
            })}
          </div>

          <div className="flex justify-between text-[10px] text-[#8D928B] font-medium pt-1.5 px-1">
            {[55, 60, 65, 70, 75].map((num) => (
              <span
                key={num}
                className={
                  Math.abs(weightKg - num) <= 2
                    ? "text-[#141715] font-bold"
                    : ""
                }
              >
                {num}
              </span>
            ))}
          </div>

          {!readOnly && (
            <div className="pt-2.5">
              <input
                type="range"
                min={50}
                max={90}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full vernier-slider"
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  // Minimalist Interactive Dropdown Button
  const renderCustomSansDropdown = (
    key: "avoid" | "allergens" | "flavor" | "reminder",
    currentValue: string,
    options: { value: string; label: string }[],
    onSelect: (val: string) => void
  ) => {
    const isOpen = openDropdownKey === key;
    const currentLabel =
      options.find((o) => o.value === currentValue)?.label || currentValue;

    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpenDropdownKey(isOpen ? null : key)}
          className={BTN_PILL_ACTIVE}
        >
          <span>{currentLabel}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#8D928B] transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.97 }}
              transition={{ duration: 0.18, ease: IOS_EASE }}
              className="absolute right-0 mt-2 w-44 bg-white rounded-[18px] shadow-[0_12px_36px_rgba(0,0,0,0.1)] py-1.5 z-50 font-sans"
            >
              {options.map((opt) => {
                const isSelected = currentValue === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onSelect(opt.value);
                      setOpenDropdownKey(null);
                    }}
                    className={`w-full px-4 py-2 text-left text-[13px] font-sans flex items-center justify-between transition ${
                      isSelected
                        ? "bg-[#F6F7F5] text-[#141715] font-semibold"
                        : "text-[#5C615B] hover:bg-[#F6F7F5]"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {isSelected && (
                      <span className="text-[#141715] font-bold">✓</span>
                    )}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  // Minimalist Calendar Card
  const renderCalendarCard = () => (
    <div className={`${CARD_CLS} space-y-3.5`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={T_CARD_TITLE}>December, 2025</span>
        </div>

        {/* Clean Segmented Toggle */}
        <div className="bg-white p-1 rounded-full flex items-center gap-0.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          {(["week", "month"] as const).map((mode) => {
            const active = calendarRange === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setCalendarRange(mode)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold capitalize transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-[#181B19] text-white"
                    : "text-[#8D928B] hover:text-[#141715]"
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      {calendarRange === "month" && (
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-[#8D928B]">
          <span>Sun</span>
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
        </div>
      )}

      <div className="grid grid-cols-7 gap-1">
        {visibleCalendarDays.map((d) => {
          const isSelected = selectedDate === d.date;
          const slots = [
            d.meals.Breakfast,
            d.meals.Lunch,
            d.meals.Dinner,
          ];
          return (
            <button
              key={d.date}
              onClick={() => setSelectedDate(d.date)}
              className={`flex flex-col items-center ${
                calendarRange === "month" ? "py-1.5" : "py-2.5"
              } rounded-[14px] transition-all duration-200 active:scale-95 cursor-pointer ${
                isSelected
                  ? "bg-[#181B19] text-white"
                  : "hover:bg-white/80 text-[#141715]"
              }`}
            >
              {calendarRange === "week" && (
                <span
                  className={`text-[10px] font-medium ${
                    isSelected ? "text-white/70" : "text-[#8D928B]"
                  }`}
                >
                  {d.dayName}
                </span>
              )}
              <span className="text-[13px] font-semibold mt-0.5">{d.date}</span>
              <div className="mt-1.5 flex items-center gap-[3px]">
                {slots.map((s, idx) => (
                  <span
                    key={idx}
                    className={`w-1.5 h-1.5 rounded-full ${
                      s.status === "dining_out"
                        ? isSelected
                          ? "bg-white/35"
                          : "bg-[#C8CCC5]"
                        : isSelected
                        ? "bg-[#8EC35E]"
                        : "bg-[#7BA852]"
                    }`}
                  />
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  // Minimalist Dietary Preferences Section (Clear Outside Header + Medium Row Labels)
  const renderDietaryDropdownsWithOther = () => (
    <div className="space-y-2">
      <div className="px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8D928B]">
        Dietary Preferences
      </div>
      <div className={`${CARD_CLS} space-y-3.5`}>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-medium text-[#141715]">
              Foods to Avoid
            </span>
            {renderCustomSansDropdown(
              "avoid",
              avoidFoods,
              [
                { value: "None", label: "None" },
                { value: "Cilantro", label: "Cilantro" },
                { value: "Spicy", label: "Spicy" },
                { value: "Other", label: "Other..." },
              ],
              setAvoidFoods
            )}
          </div>
          {avoidFoods === "Other" && (
            <input
              type="text"
              value={customAvoidFoods}
              onChange={(e) => setCustomAvoidFoods(e.target.value)}
              placeholder="Please specify foods to avoid..."
              className="w-full px-3.5 py-2.5 bg-white rounded-[14px] text-[13px] text-[#141715] placeholder:text-[#A3A8A1] outline-none"
            />
          )}
        </div>

        <div className="h-[1px] bg-[#E8EAE5]" />

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-medium text-[#141715]">
              Allergens
            </span>
            {renderCustomSansDropdown(
              "allergens",
              allergens,
              [
                { value: "None", label: "None" },
                { value: "Seafood", label: "Seafood" },
                { value: "Peanuts", label: "Peanuts" },
                { value: "Lactose", label: "Lactose" },
                { value: "Other", label: "Other..." },
              ],
              setAllergens
            )}
          </div>
          {allergens === "Other" && (
            <input
              type="text"
              value={customAllergens}
              onChange={(e) => setCustomAllergens(e.target.value)}
              placeholder="Please specify your allergens..."
              className="w-full px-3.5 py-2.5 bg-white rounded-[14px] text-[13px] text-[#141715] placeholder:text-[#A3A8A1] outline-none"
            />
          )}
        </div>

        <div className="h-[1px] bg-[#E8EAE5]" />

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-medium text-[#141715]">
              Flavor Preferences
            </span>
            {renderCustomSansDropdown(
              "flavor",
              flavorPref,
              [
                { value: "Regular", label: "Regular" },
                { value: "Light", label: "Light" },
                { value: "Savory", label: "Savory" },
                { value: "Other", label: "Other..." },
              ],
              setFlavorPref
            )}
          </div>
          {flavorPref === "Other" && (
            <input
              type="text"
              value={customFlavorPref}
              onChange={(e) => setCustomFlavorPref(e.target.value)}
              placeholder="Please specify your flavor preference..."
              className="w-full px-3.5 py-2.5 bg-white rounded-[14px] text-[13px] text-[#141715] placeholder:text-[#A3A8A1] outline-none"
            />
          )}
        </div>
      </div>
    </div>
  );

  // Quiet Minimalist Integrated Stepper Capsule [ -  1  + ]
  const renderStepperCapsule = (
    value: number,
    onDecrement: (e: React.MouseEvent) => void,
    onIncrement: (e: React.MouseEvent) => void,
    fullWidth?: boolean
  ) => (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`h-8 rounded-full bg-white inline-flex items-center justify-between px-1 ${
        fullWidth ? "w-full" : "gap-1.5"
      }`}
    >
      <button type="button" onClick={onDecrement} className={BTN_STEPPER}>
        -
      </button>
      <span className="min-w-[18px] text-center text-[12px] font-semibold text-[#141715]">
        {value}
      </span>
      <button type="button" onClick={onIncrement} className={BTN_STEPPER}>
        +
      </button>
    </div>
  );

  // Reference-Inspired Ultra-Clean Fridge Item Row (Unified Tonal Pill + Circular White Icon + Urgent ! + Circular Countdown)
  const renderEnhancedFridgeRow = (item: FridgeItem) => {
    const vis = getFreshnessVisuals(item);
    return (
      <div
        key={item.id}
        onClick={() => setEditingFridgeItem(item)}
        className="flex items-center justify-between gap-2.5 rounded-[22px] px-3.5 py-3 cursor-pointer transition-colors duration-150 bg-[#F6F7F5] hover:bg-[#EFF1EC]"
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-2xl shrink-0">
            <span>{item.emoji}</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className={`${T_ITEM_NAME} leading-snug truncate`}>
              {item.name}
            </div>
            <div className="text-[11px] text-[#8D928B] mt-0.5 truncate">
              {item.dateAdded}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {renderStepperCapsule(
            item.servings,
            (e) => adjustFridgeServings(item.id, -1, e),
            (e) => adjustFridgeServings(item.id, 1, e)
          )}

          {/* Fixed-width urgent slot keeps every stepper aligned on the exact same vertical axis */}
          <span
            aria-hidden={!vis.isUrgent}
            className={`text-[14px] font-bold w-3 text-center shrink-0 ${
              vis.isCritical
                ? "text-[#D6453A]"
                : vis.isUrgent
                ? "text-[#141715]"
                : "opacity-0"
            }`}
          >
            !
          </span>

          <div
            className={`w-10 h-10 rounded-full bg-white text-[12px] font-semibold flex items-center justify-center shrink-0 ${vis.textColor}`}
          >
            {vis.label}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-[100dvh] w-full app-gradient-bg desktop-studio-stage select-none font-sans md:h-[100dvh] md:overflow-hidden md:flex md:items-center md:justify-center md:p-5">
      {/* =====================================================================
          RESPONSIVE IPHONE MOCKUP FRAME (DESKTOP >= 768px ONLY; FULL-BLEED ON MOBILE)
         ===================================================================== */}
      <div className="relative w-full md:w-[412px] md:h-[min(864px,calc(100dvh-40px))] md:rounded-[56px] md:p-[11px] md:bg-[#191B1A] md:shadow-[0_30px_80px_-20px_rgba(20,23,21,0.22),0_0_0_1px_rgba(255,255,255,0.12)_inset,0_0_0_3px_#D7DAD4] md:shrink-0">
        {/* Subtle Hardware Side Buttons (Desktop only) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute -left-[4px] top-[118px] w-[3px] h-[28px] rounded-l-sm bg-[#C7CAC4]"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute -left-[4px] top-[168px] w-[3px] h-[52px] rounded-l-sm bg-[#C7CAC4]"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute -left-[4px] top-[232px] w-[3px] h-[52px] rounded-l-sm bg-[#C7CAC4]"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute -right-[4px] top-[186px] w-[3px] h-[74px] rounded-r-sm bg-[#C7CAC4]"
        />

        {/* Phone Screen Glass — md:transform-gpu locks all fixed docks/sheets inside the bezel on desktop */}
        <div className="relative w-full min-h-[100dvh] md:min-h-0 md:h-full md:rounded-[45px] md:overflow-hidden md:transform-gpu app-gradient-bg flex flex-col">
          {/* Dynamic Island (Desktop mockup only; hidden on real phones) */}
          <div
            aria-hidden="true"
            className="hidden md:flex pointer-events-none absolute top-[11px] left-1/2 -translate-x-1/2 z-[60] w-[112px] h-[30px] rounded-full bg-[#0B0C0C] items-center justify-end pr-2.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#171B24] ring-1 ring-[#272D3B]" />
          </div>

          {/* Scrollable App Viewport */}
          <div className="relative w-full max-w-[480px] min-h-[100dvh] md:min-h-0 md:h-full md:overflow-y-auto md:pt-[42px] md:pb-[16px] mx-auto flex flex-col font-sans no-scrollbar">
        {/* ===================================================================
            SCREEN 1: ORIGINAL FRESHDATE EDITORIAL LANDING PAGE
           =================================================================== */}
        {appStage === "login" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, ease: IOS_EASE }}
            className="flex-1 px-6 pt-[max(20px,env(safe-area-inset-top))] md:pt-5 pb-[max(24px,env(safe-area-inset-bottom))] flex flex-col justify-between bg-transparent relative overflow-hidden"
          >
            {/* Top-Left FreshDate Unified Brand Lockup (Fridge + Calendar Emblem + VanillaX Wordmark) */}
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex items-center gap-2.5"
            >
              <div className="w-7 h-7 rounded-[9px] bg-gradient-to-br from-[#272C29] to-[#131614] flex items-center justify-center shadow-[0_2px_10px_rgba(20,23,21,0.22)] shrink-0">
                <svg
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                  className="w-[18px] h-[18px]"
                >
                  {/* Twin fresh-sage calendar rings */}
                  <rect
                    x="9.5"
                    y="2.2"
                    width="2.4"
                    height="4.8"
                    rx="1.2"
                    fill="#86C456"
                  />
                  <rect
                    x="16.1"
                    y="2.2"
                    width="2.4"
                    height="4.8"
                    rx="1.2"
                    fill="#86C456"
                  />
                  {/* Ultra-simple pure white two-door fridge body */}
                  <rect
                    x="6"
                    y="5"
                    width="16"
                    height="20"
                    rx="4.5"
                    fill="#FFFFFF"
                  />
                  <line
                    x1="6"
                    y1="11.8"
                    x2="22"
                    y2="11.8"
                    stroke="#181B19"
                    strokeWidth="1.6"
                  />
                  {/* Simple crisp green fridge door handles */}
                  <rect
                    x="9.2"
                    y="7.4"
                    width="1.8"
                    height="2.6"
                    rx="0.9"
                    fill="#7BC04B"
                  />
                  <rect
                    x="9.2"
                    y="14.4"
                    width="1.8"
                    height="5.2"
                    rx="0.9"
                    fill="#7BC04B"
                  />
                </svg>
              </div>
              <span className="font-display-title text-[20px] font-bold not-italic text-[#141715] tracking-[-0.025em] leading-none">
                FreshDate
              </span>
            </motion.div>

            {/* Playful Interactive Multi-Scale Floating Food Emoji Constellation */}
            <div className="relative flex-1 min-h-[280px] my-3 flex items-center justify-center select-none">
              {/* Breathing Ambient Botanical Aura */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: [0.75, 1, 0.75], scale: [0.96, 1.06, 0.96] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute w-[250px] h-[250px] rounded-full bg-[#EFF5E7]/90 blur-2xl"
              />

              {/* Hero Large Centerpiece Orb — Tap to cycle fresh foods, drag & snap back */}
              <motion.button
                type="button"
                aria-label="Swap featured food"
                onClick={() =>
                  setHeroEmojiIdx((prev) => (prev + 1) % HERO_EMOJIS.length)
                }
                drag
                dragSnapToOrigin
                dragElastic={0.35}
                initial={{ opacity: 0, scale: 0.55, rotate: -14 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -7, 0],
                  rotate: [-4, 3, -4],
                }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
                transition={{
                  opacity: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  scale: { type: "spring", stiffness: 280, damping: 18 },
                  y: {
                    duration: 4.4,
                    delay: 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  rotate: {
                    duration: 6.2,
                    delay: 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="relative z-20 w-[106px] h-[106px] rounded-full bg-white shadow-[0_24px_54px_-12px_rgba(32,56,22,0.16)] border border-black/[0.03] flex items-center justify-center cursor-grab active:cursor-grabbing"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={heroEmojiIdx}
                    initial={{ scale: 0.4, rotate: -22, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0.4, rotate: 22, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 20 }}
                    className="text-[54px] leading-none block"
                  >
                    {HERO_EMOJIS[heroEmojiIdx]}
                  </motion.span>
                </AnimatePresence>
              </motion.button>

              {/* Medium Orb 1 (Upper-Right): Radial Burst Out + Curved Orbit + Draggable */}
              <motion.div
                drag
                dragSnapToOrigin
                dragElastic={0.45}
                initial={{ opacity: 0, scale: 0.3, x: -72, y: 66, rotate: -25 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: [0, 5, 0, -4, 0],
                  y: [0, -6, 0, 5, 0],
                  rotate: [10, 16, 10],
                }}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.9 }}
                transition={{
                  opacity: { duration: 0.4, delay: 0.12 },
                  scale: {
                    type: "spring",
                    stiffness: 240,
                    damping: 18,
                    delay: 0.12,
                  },
                  x: {
                    duration: 5.4,
                    delay: 0.65,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  y: {
                    duration: 4.2,
                    delay: 0.65,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  rotate: {
                    duration: 5.8,
                    delay: 0.65,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="absolute top-[8%] right-[10%] z-10 w-[72px] h-[72px] rounded-full bg-white shadow-[0_14px_32px_rgba(20,23,21,0.08)] border border-black/[0.03] flex items-center justify-center text-[38px] cursor-grab active:cursor-grabbing"
              >
                🍓
              </motion.div>

              {/* Medium Orb 2 (Mid-Left): Milk */}
              <motion.div
                drag
                dragSnapToOrigin
                dragElastic={0.45}
                initial={{ opacity: 0, scale: 0.3, x: 86, y: 18, rotate: 24 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: [0, -5, 0, 4, 0],
                  y: [0, -7, 0, 4, 0],
                  rotate: [-10, -4, -10],
                }}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.9 }}
                transition={{
                  opacity: { duration: 0.4, delay: 0.18 },
                  scale: {
                    type: "spring",
                    stiffness: 240,
                    damping: 18,
                    delay: 0.18,
                  },
                  x: {
                    duration: 5.8,
                    delay: 0.72,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  y: {
                    duration: 4.7,
                    delay: 0.72,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  rotate: {
                    duration: 6.1,
                    delay: 0.72,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="absolute top-[28%] left-[5%] z-10 w-[68px] h-[68px] rounded-full bg-white shadow-[0_14px_32px_rgba(20,23,21,0.08)] border border-black/[0.03] flex items-center justify-center text-[35px] cursor-grab active:cursor-grabbing"
              >
                🥛
              </motion.div>

              {/* Medium Orb 3 (Lower-Right): Avocado */}
              <motion.div
                drag
                dragSnapToOrigin
                dragElastic={0.45}
                initial={{ opacity: 0, scale: 0.3, x: -74, y: -62, rotate: 22 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: [0, 4, 0, -5, 0],
                  y: [0, 6, 0, -5, 0],
                  rotate: [-8, -14, -8],
                }}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.9 }}
                transition={{
                  opacity: { duration: 0.4, delay: 0.24 },
                  scale: {
                    type: "spring",
                    stiffness: 240,
                    damping: 18,
                    delay: 0.24,
                  },
                  x: {
                    duration: 5.1,
                    delay: 0.78,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  y: {
                    duration: 4.4,
                    delay: 0.78,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  rotate: {
                    duration: 5.5,
                    delay: 0.78,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="absolute bottom-[10%] right-[11%] z-10 w-[66px] h-[66px] rounded-full bg-white shadow-[0_14px_32px_rgba(20,23,21,0.08)] border border-black/[0.03] flex items-center justify-center text-[34px] cursor-grab active:cursor-grabbing"
              >
                🥑
              </motion.div>

              {/* Small Satellite Orb 1 (Top-Left): Blueberries */}
              <motion.div
                drag
                dragSnapToOrigin
                dragElastic={0.5}
                initial={{ opacity: 0, scale: 0.25, x: 52, y: 74 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: [0, -4, 0, 3, 0],
                  y: [0, -5, 0, 4, 0],
                  rotate: [10, 20, 10],
                }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.88 }}
                transition={{
                  opacity: { duration: 0.38, delay: 0.28 },
                  scale: {
                    type: "spring",
                    stiffness: 260,
                    damping: 18,
                    delay: 0.28,
                  },
                  x: {
                    duration: 4.5,
                    delay: 0.82,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  y: {
                    duration: 3.6,
                    delay: 0.82,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  rotate: {
                    duration: 5.2,
                    delay: 0.82,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="absolute top-[10%] left-[21%] z-10 w-[44px] h-[44px] rounded-full bg-white shadow-[0_10px_22px_rgba(20,23,21,0.07)] border border-black/[0.03] flex items-center justify-center text-[22px] cursor-grab active:cursor-grabbing"
              >
                🫐
              </motion.div>

              {/* Small Satellite Orb 2 (Bottom-Left): Carrot */}
              <motion.div
                drag
                dragSnapToOrigin
                dragElastic={0.5}
                initial={{ opacity: 0, scale: 0.25, x: 64, y: -58 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: [0, 4, 0, -4, 0],
                  y: [0, 5, 0, -4, 0],
                  rotate: [-14, -6, -14],
                }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.88 }}
                transition={{
                  opacity: { duration: 0.38, delay: 0.34 },
                  scale: {
                    type: "spring",
                    stiffness: 260,
                    damping: 18,
                    delay: 0.34,
                  },
                  x: {
                    duration: 4.8,
                    delay: 0.88,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  y: {
                    duration: 3.9,
                    delay: 0.88,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  rotate: {
                    duration: 5.0,
                    delay: 0.88,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="absolute bottom-[13%] left-[16%] z-10 w-[48px] h-[48px] rounded-full bg-white shadow-[0_10px_22px_rgba(20,23,21,0.07)] border border-black/[0.03] flex items-center justify-center text-[24px] cursor-grab active:cursor-grabbing"
              >
                🥕
              </motion.div>

              {/* Micro Satellite Orb 3 (Mid-Right): Egg */}
              <motion.div
                drag
                dragSnapToOrigin
                dragElastic={0.5}
                initial={{ opacity: 0, scale: 0.25, x: -96, y: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: [0, -3, 0, 4, 0],
                  y: [0, -4, 0, 4, 0],
                  rotate: [8, 16, 8],
                }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.88 }}
                transition={{
                  opacity: { duration: 0.38, delay: 0.4 },
                  scale: {
                    type: "spring",
                    stiffness: 260,
                    damping: 18,
                    delay: 0.4,
                  },
                  x: {
                    duration: 4.2,
                    delay: 0.94,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  y: {
                    duration: 3.4,
                    delay: 0.94,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  rotate: {
                    duration: 4.6,
                    delay: 0.94,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="absolute top-[47%] right-[4%] z-10 w-[40px] h-[40px] rounded-full bg-white shadow-[0_10px_22px_rgba(20,23,21,0.07)] border border-black/[0.03] flex items-center justify-center text-[20px] cursor-grab active:cursor-grabbing"
              >
                🥚
              </motion.div>
            </div>

            {/* Lower-Center Editorial Headline + Distinctive FreshDate Auth Stack */}
            <div className="relative z-10 flex flex-col">
              <div className="text-center mb-6">
                <h1 className="font-display-title text-[32px] font-semibold not-italic text-[#141715] tracking-[-0.025em] leading-[1.14]">
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.16,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block"
                    >
                      Freshness,
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block"
                    >
                      made <span className="text-[#5E8D3B]">effortless.</span>
                    </motion.span>
                  </span>
                </h1>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.52,
                  delay: 0.36,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="space-y-2.5"
              >
                <button
                  type="button"
                  onClick={() => setAppStage("intro")}
                  className="w-full h-[50px] rounded-full bg-[#181B19] hover:bg-[#2A2C2A] active:scale-[0.985] text-white text-[14.5px] font-medium inline-flex items-center justify-center gap-2.5 transition cursor-pointer"
                >
                  <svg
                    viewBox="0 0 17 20"
                    fill="currentColor"
                    aria-hidden="true"
                    className="w-[14px] h-[17px] -mt-0.5"
                  >
                    <path d="M13.54 10.62c-.02-2.16 1.77-3.21 1.85-3.26-1.01-1.48-2.58-1.68-3.13-1.7-1.32-.14-2.6.79-3.27.79-.68 0-1.72-.77-2.83-.75-1.45.02-2.8.85-3.54 2.15-1.52 2.64-.39 6.53 1.08 8.67.72 1.04 1.58 2.21 2.71 2.17 1.09-.04 1.5-.7 2.82-.7 1.31 0 1.69.7 2.83.68 1.17-.02 1.91-1.06 2.62-2.11.83-1.21 1.17-2.38 1.19-2.44-.03-.01-2.31-.89-2.33-3.5zM11.39 4.24c.6-.73 1-1.74.89-2.74-.86.04-1.91.57-2.52 1.3-.55.64-1.03 1.67-.9 2.65.96.07 1.94-.49 2.53-1.21z" />
                  </svg>
                  <span>Continue with Apple</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAppStage("intro")}
                    className="h-[48px] rounded-full bg-[#F4F5F3] hover:bg-[#EAECE7] active:scale-[0.985] text-[#141715] text-[14px] font-medium inline-flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="w-[15px] h-[15px]"
                    >
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    <span>Google</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowEmailLoginSheet(true)}
                    className="h-[48px] rounded-full bg-[#F4F5F3] hover:bg-[#EAECE7] active:scale-[0.985] text-[#141715] text-[14px] font-medium inline-flex items-center justify-center transition cursor-pointer"
                  >
                    Email
                  </button>
                </div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.5 }}
                className="pt-4 text-center text-[11px] text-[#9BA099]"
              >
                By continuing, you agree to FreshDate&apos;s{" "}
                <span className="text-[#5C615B] font-medium">Terms</span> &amp;{" "}
                <span className="text-[#5C615B] font-medium">Privacy</span>
              </motion.p>
            </div>

            {/* Clean Slide-Up Sheet for Email Login */}
            <AnimatePresence>
              {showEmailLoginSheet && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: IOS_EASE }}
                  onClick={() => setShowEmailLoginSheet(false)}
                  className="fixed inset-0 max-w-[480px] mx-auto z-50 bg-black/30 backdrop-blur-xs flex items-end"
                >
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.26, ease: IOS_EASE }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full bg-white rounded-t-[28px] p-6 pb-[max(28px,env(safe-area-inset-bottom))] space-y-5 shadow-2xl"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="font-display-title text-[22px] font-bold text-[#141715]">
                        Sign in with Email
                      </h2>
                      <button
                        type="button"
                        onClick={() => setShowEmailLoginSheet(false)}
                        className={BTN_ICON_CIRCLE}
                        aria-label="Close"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className={`${CARD_CLS} space-y-4 p-4`}>
                      <div>
                        <label className="text-[12px] font-medium text-[#7E837D]">
                          Email
                        </label>
                        <input
                          type="email"
                          value={userEmail}
                          onChange={(e) => setUserEmail(e.target.value)}
                          className="w-full mt-1.5 px-4 py-3 rounded-[14px] bg-white text-[14px] text-[#141715] outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[12px] font-medium text-[#7E837D]">
                          Password
                        </label>
                        <input
                          type="password"
                          defaultValue="••••••••••••"
                          className="w-full mt-1.5 px-4 py-3 rounded-[14px] bg-white text-[14px] text-[#141715] outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setShowEmailLoginSheet(false);
                        setAppStage("intro");
                      }}
                      className="w-full h-[50px] rounded-full bg-[#181B19] hover:bg-[#2A2C2A] active:scale-[0.985] text-white text-[14.5px] font-medium transition cursor-pointer"
                    >
                      Continue
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ===================================================================
            SCREEN 1.5: MINIMALIST BRAND WELCOME PAGE (Editorial Choreography)
           =================================================================== */}
        {appStage === "intro" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 px-6 pt-[max(24px,env(safe-area-inset-top))] md:pt-4 pb-[max(32px,env(safe-area-inset-bottom))] flex flex-col justify-between bg-transparent relative overflow-hidden"
          >
            {/* Centered Iconic Brand Lockup + Choreographed 3-Feature Overview */}
            <div className="relative z-10 my-auto pb-4 flex flex-col items-center">
              <div className="text-center">
                <h1 className="font-display-title text-[44px] font-semibold not-italic text-[#1D201E] tracking-[-0.025em] leading-[1.08]">
                  {/* Line 1: Masked Editorial Slide-Up + Live SVG Path Draw */}
                  <span className="block overflow-hidden pt-2 -mt-2">
                    <motion.span
                      initial={{ y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.62,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block"
                    >
                      W
                      <span className="relative inline-block">
                        e
                        <svg
                          viewBox="0 0 32 20"
                          fill="none"
                          aria-hidden="true"
                          className="absolute -top-[7px] left-1/2 -translate-x-1/2 w-[30px] h-[18px] pointer-events-none"
                        >
                          <motion.path
                            d="M15.5 17.5 C15.5 11.5, 19 5.5, 27.5 4.5 C25.5 10.5, 21.5 13.5, 15.5 13.5"
                            stroke="#6B9E43"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{
                              duration: 0.6,
                              delay: 0.34,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                          <motion.path
                            d="M15.5 16 C14.5 11.5, 10.5 7.5, 4.5 8.5 C6.5 13, 10.5 15, 15.5 15"
                            stroke="#1D201E"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{
                              duration: 0.55,
                              delay: 0.42,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        </svg>
                      </span>
                      lcome to
                    </motion.span>
                  </span>

                  {/* Line 2: Masked Editorial Slide-Up */}
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.62,
                        delay: 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block"
                    >
                      FreshDate
                    </motion.span>
                  </span>
                </h1>

                {/* Optical Focus-Blur Tagline Resolve */}
                <motion.p
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.55,
                    delay: 0.32,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-3 text-[15px] font-medium text-[#2A2E2B] tracking-[-0.01em]"
                >
                  Buy only{" "}
                  <span className="text-[#6B9E43] font-semibold">
                    what you&apos;ll eat
                  </span>
                </motion.p>
              </div>

              {/* Precision Tight-Stagger Feature Cascade */}
              <div className="mt-6 w-full max-w-[316px] space-y-3.5">
                {[
                  {
                    icon: Refrigerator,
                    title: "Track your fridge",
                    desc: "Scan groceries and see expiry countdowns at a glance.",
                  },
                  {
                    icon: Calendar,
                    title: "Plan your week",
                    desc: "Log meals out and match recipes to ingredients you already have.",
                  },
                  {
                    icon: ClipboardList,
                    title: "Weekly buying guide",
                    desc: "Recommended portions per food group so you never overbuy.",
                  },
                ].map((feat, idx) => {
                  const Icon = feat.icon;
                  return (
                    <motion.div
                      key={feat.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.52,
                        delay: 0.44 + idx * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-start gap-3.5"
                    >
                      <motion.div
                        initial={{ scale: 0.86, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.46 + idx * 0.09,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="w-9 h-9 rounded-full bg-[#F1F6EB] flex items-center justify-center text-[#558434] shrink-0 mt-0.5"
                      >
                        <Icon className="w-4 h-4" strokeWidth={1.9} />
                      </motion.div>
                      <div className="text-left">
                        <div className="text-[14px] font-semibold text-[#141715] leading-snug">
                          {feat.title}
                        </div>
                        <p className="text-[12.5px] text-[#7E837D] leading-relaxed mt-0.5">
                          {feat.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.72,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 pt-4"
            >
              <button
                onClick={() => setAppStage("onboarding")}
                className={`w-full ${BTN_PRIMARY}`}
              >
                Continue
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* ===================================================================
            SCREEN 2: BASIC SETTINGS (Choreographed Editorial Entrance)
           =================================================================== */}
        {appStage === "onboarding" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 px-5 pt-[max(20px,env(safe-area-inset-top))] pb-[max(28px,env(safe-area-inset-bottom))] flex flex-col justify-between bg-transparent"
          >
            <div className="space-y-5">
              <motion.div
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-between"
              >
                <button
                  onClick={() => setAppStage("intro")}
                  className={BTN_ICON_CIRCLE}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="w-9" />
              </motion.div>

              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={T_PAGE_TITLE}
                >
                  Basic Settings
                </motion.h1>
              </div>

              <div className="space-y-5">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {renderVernierWeightCard(false)}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.22,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="space-y-2"
                >
                  <div className="px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8D928B]">
                    Household
                  </div>
                  <div className={`${CARD_CLS} flex items-center justify-between`}>
                    <span className="text-[14px] font-medium text-[#141715]">
                      Number of Diners
                    </span>
                    {renderStepperCapsule(
                      dinersCount,
                      () => setDinersCount(Math.max(1, dinersCount - 1)),
                      () => setDinersCount(dinersCount + 1)
                    )}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {renderDietaryDropdownsWithOther()}
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pt-6"
            >
              <button
                onClick={() => {
                  setOpenDropdownKey(null);
                  setAppStage("main");
                  setActiveTab("week");
                  notify("Welcome to FRESHDATE!");
                }}
                className={`w-full ${BTN_PRIMARY}`}
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* ===================================================================
            MAIN APP STAGE (4 TABS — CHOREOGRAPHED ENTRY + MINIMALIST HIERARCHY)
           =================================================================== */}
        {appStage === "main" && (
          <>
            <motion.main
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col pt-[max(14px,env(safe-area-inset-top))] pb-28 bg-transparent"
            >
              {/* -------------------------------------------------------------
                  TAB 1: MY WEEK (Screens #8, #9, #10)
                 ------------------------------------------------------------- */}
              {activeTab === "week" && (
                <motion.div
                  key={`week-${weekSubScreen}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 flex flex-col px-5 pt-1 space-y-4"
                >
                  {weekSubScreen === "overview" && (
                    <>
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-center justify-between"
                      >
                        <h1 className={T_TAB_TITLE}>My Week</h1>
                        <button
                          onClick={() => setImportScreen("hub")}
                          className={BTN_ICON_CIRCLE}
                          aria-label="Import food"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </motion.div>

                      <div className={FRIDGE_FRAME_CLS}>
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.42,
                            delay: 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          {renderCalendarCard()}
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.42,
                            delay: 0.12,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`${CONTEXT_BAR_CLS} flex items-center justify-between`}
                        >
                          <span className="text-[13px] font-medium text-[#5C615B]">
                            Total absences this {calendarRange}
                          </span>
                          <span className="text-[13px] font-semibold text-[#141715] bg-white px-3 py-1 rounded-full">
                            {totalAbsencesCount}{" "}
                            {totalAbsencesCount === 1 ? "meal" : "meals"}
                          </span>
                        </motion.div>

                        {/* Pure 2-Level Meal Sections Directly on White Canvas */}
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.42,
                            delay: 0.17,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="divide-y divide-[#EFEFE9]"
                        >
                          {(["Breakfast", "Lunch", "Dinner"] as const).map(
                            (mealType) => {
                              const slot = currentDaySchedule.meals[mealType];
                              const isExpanded = expandedMeal === mealType;
                              const isOut = slot.status === "dining_out";

                              return (
                                <div
                                  key={mealType}
                                  className="py-3 first:pt-1 px-4"
                                >
                                  <div
                                    onClick={() => {
                                      if (!isOut) {
                                        setExpandedMeal((prev) =>
                                          prev === mealType ? null : mealType
                                        );
                                      }
                                    }}
                                    className={`flex items-center justify-between ${
                                      isOut ? "cursor-default" : "cursor-pointer"
                                    }`}
                                  >
                                    <div className="flex items-center gap-2">
                                      <span
                                        className={
                                          isOut
                                            ? "text-[16px] font-semibold text-[#9BA099] tracking-[-0.01em]"
                                            : T_CARD_TITLE
                                        }
                                      >
                                        {mealType}
                                      </span>
                                      {!isOut && (
                                        <ChevronDown
                                          className={`w-4 h-4 text-[#8D928B] transition-transform duration-200 ${
                                            isExpanded ? "rotate-180" : ""
                                          }`}
                                        />
                                      )}
                                    </div>

                                    <button
                                      onClick={(e) =>
                                        toggleMealAbsence(
                                          currentDaySchedule.date,
                                          mealType,
                                          e
                                        )
                                      }
                                      className={
                                        isOut
                                          ? BTN_PILL_DARK
                                          : "bg-[#F6F7F5] hover:bg-[#EFF1EC] active:scale-95 text-[#141715] font-semibold text-[12px] rounded-full px-3.5 py-1.5 transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                                      }
                                    >
                                      <span
                                        className={`w-2 h-2 rounded-full ${
                                          isOut ? "bg-[#A1A69F]" : "bg-[#7FB053]"
                                        }`}
                                      />
                                      <span>
                                        {isOut ? "Out (Absence)" : "Eat at Home"}
                                      </span>
                                    </button>
                                  </div>

                                  <AnimatePresence initial={false}>
                                    {isExpanded && !isOut && (
                                      <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{
                                          duration: 0.24,
                                          ease: IOS_EASE,
                                        }}
                                        className="overflow-hidden"
                                      >
                                        <div className="pt-3">
                                          <div className="flex flex-wrap gap-2">
                                            {slot.itemsPreview.map(
                                              (item, idx) => (
                                                <button
                                                  key={idx}
                                                  type="button"
                                                  onClick={() => {
                                                    setRecipeMealFilter(
                                                      mealType
                                                    );
                                                    setWeekSubScreen("recipes");
                                                  }}
                                                  className="bg-[#F6F7F5] hover:bg-[#EFF1EC] active:scale-[0.98] rounded-full pl-1.5 pr-3.5 py-1.5 inline-flex items-center gap-2 cursor-pointer transition"
                                                >
                                                  <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[15px] shrink-0">
                                                    {item.emoji}
                                                  </span>
                                                  <span className="text-[12.5px] font-medium text-[#4A4F49]">
                                                    {item.name}
                                                  </span>
                                                </button>
                                              )
                                            )}
                                          </div>
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              );
                            }
                          )}
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.42,
                            delay: 0.22,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="grid grid-cols-2 gap-3 mt-auto pt-3"
                        >
                          <button
                            onClick={() => {
                              if (expandedMeal)
                                setRecipeMealFilter(expandedMeal);
                              setWeekSubScreen("recipes");
                            }}
                            className={`${BTN_SECONDARY} w-full px-3`}
                          >
                            Recipe Matches
                          </button>
                          <button
                            onClick={handleImportSchedule}
                            className={`${BTN_SECONDARY} w-full px-3`}
                          >
                            Import Schedule
                          </button>
                        </motion.div>
                      </div>
                    </>
                  )}

                  {/* SCREEN #9: RECIPES */}
                  {weekSubScreen === "recipes" && (
                    <>
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => setWeekSubScreen("overview")}
                          className={BTN_ICON_CIRCLE}
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setImportScreen("hub")}
                          className={BTN_ICON_CIRCLE}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div>
                        <h1 className={T_PAGE_TITLE}>Recipes</h1>
                      </div>

                      <div className={FRIDGE_FRAME_CLS}>
                        {renderCalendarCard()}

                        {/* Unified Segmented Meal Filter + Swipeable Recipes */}
                        <div className="space-y-3.5 relative pt-1">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-[#F6F7F5] p-1 rounded-full grid grid-cols-3 gap-0.5">
                              {(["Breakfast", "Lunch", "Dinner"] as const).map(
                                (m) => {
                                  const active = recipeMealFilter === m;
                                  return (
                                    <button
                                      key={m}
                                      type="button"
                                      onClick={() => {
                                        setRecipeMealFilter(m);
                                        setExpandedMeal(m);
                                        setShowRecipeMealMenu(false);
                                        const firstMatch = RECIPES.find(
                                          (r) =>
                                            r.mealType === m &&
                                            !dismissedRecipeIds.includes(r.id)
                                        );
                                        if (firstMatch)
                                          setActiveRecipe(firstMatch);
                                      }}
                                      className={`py-1.5 rounded-full text-[12px] font-semibold transition-all duration-200 cursor-pointer ${
                                        active
                                          ? "bg-[#181B19] text-white"
                                          : "text-[#7E837D] hover:text-[#141715]"
                                      }`}
                                    >
                                      {m}
                                    </button>
                                  );
                                }
                              )}
                            </div>

                            {dismissedRecipeIds.length > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  setDismissedRecipeIds([]);
                                  notify("Restored all dishes");
                                }}
                                aria-label="Reset dishes"
                                className="h-9 px-3 bg-[#F6F7F5] hover:bg-[#EFF1EC] active:scale-95 text-[#5C615B] font-semibold text-[12px] rounded-full transition cursor-pointer inline-flex items-center gap-1 shrink-0"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>Reset</span>
                              </button>
                            )}
                          </div>

                          <div className="space-y-2">
                            <AnimatePresence initial={false}>
                              {recipesForCurrentMeal.map((r) => (
                                <motion.div
                                  key={r.id}
                                  layout
                                  initial={{ opacity: 0, y: 6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{
                                    opacity: 0,
                                    x: -160,
                                    height: 0,
                                    marginBottom: 0,
                                  }}
                                  transition={{
                                    duration: 0.22,
                                    ease: IOS_EASE,
                                  }}
                                  className="relative overflow-hidden rounded-[18px]"
                                >
                                  {/* Swipe-left red remove reveal */}
                                  <div className="absolute inset-0 bg-[#FBECEC] rounded-[18px] px-4 flex items-center justify-end gap-1.5 text-[#D6453A] text-[12px] font-semibold">
                                    <Trash2 className="w-4 h-4" />
                                    <span>Remove</span>
                                  </div>

                                  <motion.div
                                    drag="x"
                                    dragDirectionLock
                                    dragConstraints={{ left: -120, right: 0 }}
                                    dragElastic={{ left: 0.25, right: 0.04 }}
                                    dragSnapToOrigin
                                    onDragStart={() => {
                                      recipeDraggedRef.current = true;
                                    }}
                                    onDragEnd={(_, info) => {
                                      if (
                                        info.offset.x < -72 ||
                                        info.velocity.x < -380
                                      ) {
                                        dismissRecipe(r);
                                      }
                                      setTimeout(() => {
                                        recipeDraggedRef.current = false;
                                      }, 60);
                                    }}
                                    onClick={() => {
                                      if (recipeDraggedRef.current) return;
                                      setActiveRecipe(r);
                                      setWeekSubScreen("details");
                                    }}
                                    className="relative z-10 bg-[#F6F7F5] hover:bg-[#EFF1EC] rounded-[18px] px-3 py-2.5 flex items-center justify-between gap-3 cursor-grab active:cursor-grabbing select-none touch-pan-y"
                                  >
                                    <div className="flex items-center gap-3 min-w-0">
                                      <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[18px] shrink-0">
                                        {r.emoji}
                                      </div>
                                      <div className="min-w-0">
                                        <div className="text-[14px] font-semibold text-[#141715] truncate">
                                          {r.title}
                                        </div>
                                        <div className="text-[11px] text-[#8D928B] mt-0.5">
                                          {r.time}
                                        </div>
                                      </div>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-[#A3A8A1] shrink-0" />
                                  </motion.div>
                                </motion.div>
                              ))}
                            </AnimatePresence>

                            {recipesForCurrentMeal.length === 0 && (
                              <div className="bg-[#F6F7F5] rounded-[18px] py-6 px-4 text-center space-y-2.5">
                                <p className="text-[13px] text-[#7E837D]">
                                  No {recipeMealFilter.toLowerCase()} ideas left
                                </p>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setDismissedRecipeIds([]);
                                    notify("Restored all dishes");
                                  }}
                                  className="bg-white hover:bg-[#EFF1EC] text-[#141715] font-semibold text-[12px] rounded-full px-4 py-1.5 transition cursor-pointer inline-flex items-center gap-1.5"
                                >
                                  <RotateCcw className="w-3.5 h-3.5" />
                                  <span>Restore dishes</span>
                                </button>
                              </div>
                            )}
                          </div>

                          {recipesForCurrentMeal.length > 0 && (
                            <button
                              onClick={() => {
                                setActiveRecipe(recipesForCurrentMeal[0]);
                                setWeekSubScreen("details");
                              }}
                              className={`w-full ${BTN_PRIMARY}`}
                            >
                              <Sparkles className="w-4 h-4" />
                              <span>
                                Pick a dish for {recipeMealFilter.toLowerCase()}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  {/* SCREEN #10: RECIPE DETAILS */}
                  {weekSubScreen === "details" && (
                    <>
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => setWeekSubScreen("recipes")}
                          className={BTN_ICON_CIRCLE}
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <div className="w-9" />
                      </div>

                      <div className={FRIDGE_FRAME_CLS}>
                        <div className={`${CARD_CLS} flex items-center gap-4`}>
                          <div className="w-18 h-18 rounded-full bg-white text-4xl flex items-center justify-center shrink-0">
                            {activeRecipe.emoji}
                          </div>
                          <div className="space-y-1.5">
                            <h2 className="text-[18px] font-bold text-[#141715] tracking-tight">
                              {activeRecipe.title}
                            </h2>
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white text-[#141715]">
                                {activeRecipe.time}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className={`${CARD_CLS} space-y-4`}>
                          <h3 className={T_CARD_TITLE}>Instructions</h3>
                          <div className="space-y-3">
                            {activeRecipe.steps.map((s, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-3"
                              >
                                <div className="w-6 h-6 rounded-full bg-white text-[#141715] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                  {idx + 1}
                                </div>
                                <div>
                                  <div className={T_ITEM_NAME}>{s.title}</div>
                                  <p className="text-[12px] text-[#7E837D] leading-relaxed mt-0.5">
                                    {s.description}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-auto pt-2">
                          <button
                            onClick={() => {
                              notify(`Cooked ${activeRecipe.title}!`);
                              setWeekSubScreen("overview");
                            }}
                            className={`w-full ${BTN_PRIMARY}`}
                          >
                            Complete Cooking
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              )}

              {/* -------------------------------------------------------------
                  TAB 2: MY FRIDGE (Reference-Inspired Expiry Countdown Hierarchy)
                 ------------------------------------------------------------- */}
              {activeTab === "fridge" && (
                <motion.div
                  key="fridge"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: IOS_EASE }}
                  className="flex-1 flex flex-col px-5 pt-1 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h1 className={T_TAB_TITLE}>My Fridge</h1>
                    <button
                      onClick={() => setImportScreen("hub")}
                      className={BTN_ICON_CIRCLE}
                      aria-label="Add food"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* SECTION 1: COLLAPSIBLE REFRIGERATED (Direct Airy Rows on Pure White Canvas) */}
                  <div className="space-y-2.5">
                    <div
                      onClick={() =>
                        setCollapsedFridgeZones((prev) => ({
                          ...prev,
                          refrigerated: !prev.refrigerated,
                        }))
                      }
                      className="flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span className={T_CARD_TITLE}>Refrigerated</span>
                        <span className="text-[12px] font-medium text-[#8D928B]">
                          {refrigeratedItems.length}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8D928B] transition-transform duration-200 ${
                          !collapsedFridgeZones.refrigerated ? "rotate-180" : ""
                        }`}
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {!collapsedFridgeZones.refrigerated && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: IOS_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-2.5">
                            {refrigeratedItems.map((item) =>
                              renderEnhancedFridgeRow(item)
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* SECTION 2: COLLAPSIBLE FROZEN */}
                  <div className="space-y-2.5 pt-3 border-t border-[#EFEFE9]">
                    <div
                      onClick={() =>
                        setCollapsedFridgeZones((prev) => ({
                          ...prev,
                          frozen: !prev.frozen,
                        }))
                      }
                      className="flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span className={T_CARD_TITLE}>Frozen</span>
                        <span className="text-[12px] font-medium text-[#8D928B]">
                          {frozenItems.length}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8D928B] transition-transform duration-200 ${
                          !collapsedFridgeZones.frozen ? "rotate-180" : ""
                        }`}
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {!collapsedFridgeZones.frozen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: IOS_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-2.5">
                            {frozenItems.map((item) =>
                              renderEnhancedFridgeRow(item)
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}

              {/* -------------------------------------------------------------
                  TAB 3: WEEKLY BUYING GUIDE (Pure Portion Gap Overview)
                 ------------------------------------------------------------- */}
              {activeTab === "list" && (
                <motion.div
                  key="list"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: IOS_EASE }}
                  className="flex-1 flex flex-col px-5 pt-1 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h1 className={T_TAB_TITLE}>What to Buy</h1>
                    <button
                      onClick={() => setImportScreen("hub")}
                      className={BTN_ICON_CIRCLE}
                      aria-label="Import groceries"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Pure Category Portion Gaps (Auto-updates as groceries are imported) */}
                  <div className="flex-1 flex flex-col space-y-3">
                    {(
                      [
                        "Staples",
                        "Produce",
                        "Protein",
                        "Drinks & Condiments",
                      ] as const
                    ).map((catKey) => {
                      const quotaInfo = getCategoryDynamicQuota(catKey);
                      const isStocked = quotaInfo.netToBuy === 0;
                      const fillPct = isStocked
                        ? 100
                        : Math.min(
                            100,
                            (quotaInfo.totalInFridge /
                              Math.max(1, quotaInfo.categoryTarget)) *
                              100
                          );

                      return (
                        <div
                          key={catKey}
                          className="bg-[#F6F7F5] rounded-[22px] p-4 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className={T_CARD_TITLE}>{catKey}</div>
                              <div className="text-[12px] text-[#8D928B] mt-0.5">
                                {quotaInfo.totalInFridge} in fridge
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              {isStocked ? (
                                <span className="text-[13px] font-semibold text-[#5E8D3B]">
                                  Stocked ✓
                                </span>
                              ) : (
                                <>
                                  <div className="text-[17px] font-bold text-[#141715] tracking-tight leading-tight">
                                    {quotaInfo.quotaText}
                                  </div>
                                  <div className="text-[10.5px] font-medium text-[#8D928B] mt-0.5">
                                    missing
                                  </div>
                                </>
                              )}
                            </div>
                          </div>

                          {/* Clean Portion Coverage Bar */}
                          <div className="h-1.5 w-full rounded-full bg-white overflow-hidden">
                            <div
                              style={{ width: `${fillPct}%` }}
                              className={`h-full rounded-full transition-all duration-500 ${
                                isStocked ? "bg-[#6B9E43]" : "bg-[#9DC37C]"
                              }`}
                            />
                          </div>
                        </div>
                      );
                    })}

                    <div className="mt-auto pt-3">
                      <button
                        type="button"
                        onClick={() => setImportScreen("hub")}
                        className={`w-full ${BTN_PRIMARY}`}
                      >
                        <Plus className="w-4 h-4" />
                        <span>Import Purchased Groceries</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* -------------------------------------------------------------
                  TAB 4: ME -> PROFILE -> EDIT PROFILE (Minimalist Hierarchy)
                 ------------------------------------------------------------- */}
              {activeTab === "me" && (
                <motion.div
                  key={`me-${meSubScreen}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: IOS_EASE }}
                  className="flex-1 flex flex-col px-5 pt-1 space-y-4"
                >
                  {meSubScreen === "menu" && (
                    <>
                      <div className="flex items-center justify-between">
                        <h1 className={T_TAB_TITLE}>Me</h1>
                        <button
                          onClick={() => setImportScreen("hub")}
                          className={BTN_ICON_CIRCLE}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div className={FRIDGE_FRAME_CLS}>
                        <div
                          onClick={() => setMeSubScreen("profile_view")}
                          className="bg-[#F6F7F5] hover:bg-[#EFF1EC] rounded-[22px] p-4 flex items-center justify-between cursor-pointer active:scale-[0.99] transition"
                        >
                          <div className="flex items-center gap-3.5">
                            <div className="w-13 h-13 rounded-full bg-white flex items-center justify-center text-2xl shrink-0">
                              🙂
                            </div>
                            <div className="space-y-0.5">
                              <h2 className="text-[16px] font-semibold text-[#141715]">
                                Freshie
                              </h2>
                              <p className="text-[12px] text-[#7E837D]">
                                {weightKg} kg · {dinersCount} Diner(s) · {effectiveFlavorPref}
                              </p>
                              <p className="text-[11px] font-medium text-[#5E8D3B]">
                                Expiry Risk: Low · Share: 25%
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#A3A8A1]" />
                        </div>

                        <div className="bg-[#F6F7F5] rounded-[22px] divide-y divide-[#E9EBE6] overflow-hidden">
                          {[
                            {
                              label: "Profile",
                              action: () => setMeSubScreen("profile_view"),
                            },
                            {
                              label: "Account & Household",
                              action: () =>
                                notify("Account & Household synced"),
                            },
                            {
                              label: "Help & Support",
                              action: () =>
                                notify("Opening Storage & Help Guide"),
                            },
                            {
                              label: "Contact Us",
                              action: () => notify("support@freshdate.app"),
                            },
                            {
                              label: "Send Feedback",
                              action: () =>
                                notify("Thank you for your feedback!"),
                            },
                            {
                              label: "About",
                              action: () => setAppStage("intro"),
                            },
                            {
                              label: "Settings",
                              action: () => setMeSubScreen("profile_view"),
                            },
                          ].map((row, idx) => (
                            <button
                              key={idx}
                              onClick={row.action}
                              className="w-full px-4 py-3.5 hover:bg-[#EFF1EC] flex items-center justify-between text-[14px] font-medium text-[#141715] transition cursor-pointer"
                            >
                              <span>{row.label}</span>
                              <ChevronRight className="w-4 h-4 text-[#A3A8A1]" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {meSubScreen === "profile_view" && (
                    <>
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => {
                            setOpenDropdownKey(null);
                            setMeSubScreen("menu");
                          }}
                          className={BTN_ICON_CIRCLE}
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <div className="w-9" />
                      </div>

                      <div>
                        <h1 className={T_PAGE_TITLE}>Profile</h1>
                      </div>

                      <div className="space-y-5 flex-1 flex flex-col">
                        {renderVernierWeightCard(false)}

                        <div className="space-y-2">
                          <div className="px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8D928B]">
                            Household
                          </div>
                          <div
                            className={`${CARD_CLS} flex items-center justify-between`}
                          >
                            <span className="text-[14px] font-medium text-[#141715]">
                              Number of Diners
                            </span>
                            {renderStepperCapsule(
                              dinersCount,
                              () =>
                                setDinersCount(Math.max(1, dinersCount - 1)),
                              () => setDinersCount(dinersCount + 1)
                            )}
                          </div>
                        </div>

                        {renderDietaryDropdownsWithOther()}

                        <div className="space-y-2">
                          <div className="px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8D928B]">
                            Notifications
                          </div>
                          <div className={`${CARD_CLS} space-y-3.5`}>
                            <div className="flex items-center justify-between">
                              <span className="text-[14px] font-medium text-[#141715]">
                                Expiration Reminder
                              </span>
                              <button
                                onClick={() =>
                                  setReminderEnabled(!reminderEnabled)
                                }
                                className={`w-11 h-6 rounded-full p-0.5 transition cursor-pointer ${
                                  reminderEnabled
                                    ? "bg-[#181B19]"
                                    : "bg-[#D9DCD6]"
                                }`}
                              >
                                <div
                                  className={`w-5 h-5 rounded-full bg-white transition transform ${
                                    reminderEnabled
                                      ? "translate-x-5"
                                      : "translate-x-0"
                                  }`}
                                />
                              </button>
                            </div>

                            <div className="h-[1px] bg-[#E8EAE5]" />

                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-[14px] font-medium text-[#141715]">
                                  Reminder Interval
                                </span>
                                {renderCustomSansDropdown(
                                  "reminder",
                                  reminderDaysChoice,
                                  [
                                    { value: "1", label: "1 day" },
                                    { value: "2", label: "2 days" },
                                    { value: "3", label: "3 days" },
                                    { value: "Other", label: "Other..." },
                                  ],
                                  setReminderDaysChoice
                                )}
                              </div>

                              {reminderDaysChoice === "Other" && (
                                <div className="flex items-center gap-2 pt-1">
                                  <input
                                    type="number"
                                    min={1}
                                    max={30}
                                    value={customReminderDays}
                                    onChange={(e) =>
                                      setCustomReminderDays(e.target.value)
                                    }
                                    placeholder="Custom days..."
                                    className="flex-1 px-3.5 py-2 bg-white rounded-[14px] text-[13px] text-[#141715] outline-none"
                                  />
                                  <span className={T_META}>days before</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="mt-auto pt-3">
                          <button
                            onClick={() => {
                              setOpenDropdownKey(null);
                              setMeSubScreen("menu");
                              notify("Profile saved");
                            }}
                            className={`w-full ${BTN_PRIMARY}`}
                          >
                            Save Changes
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              )}
            </motion.main>

            {/* ===============================================================
                MODAL: "+ OTHER" INGREDIENT PICKER IN RECIPES
               =============================================================== */}
            <AnimatePresence>
              {showOtherIngredientModal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: IOS_EASE }}
                  className="fixed inset-0 max-w-[480px] mx-auto z-50 bg-black/35 backdrop-blur-xs flex items-end"
                >
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.28, ease: IOS_EASE }}
                    className="w-full bg-white rounded-t-[28px] p-5 space-y-4 shadow-2xl"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className={T_CARD_TITLE}>
                          Choose Another Ingredient
                        </h3>
                        <p className={T_META}>
                          Replace unwanted ingredients or add your own
                        </p>
                      </div>
                      <button
                        onClick={() => setShowOtherIngredientModal(false)}
                        className={BTN_ICON_CIRCLE}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      {ALTERNATIVE_INGREDIENTS.map((alt) => (
                        <button
                          key={alt.id}
                          type="button"
                          onClick={() => handleSelectOtherIngredient(alt)}
                          className="bg-[#F6F7F5] hover:bg-[#EFF1EC] active:scale-95 rounded-[16px] p-2.5 flex flex-col items-center text-center transition cursor-pointer"
                        >
                          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl mb-1.5">
                            {alt.emoji}
                          </div>
                          <span className="text-[11px] font-semibold text-[#141715]">
                            {alt.name}
                          </span>
                        </button>
                      ))}
                    </div>

                    <form
                      onSubmit={handleAddCustomOtherIngredient}
                      className="flex gap-2 pt-1"
                    >
                      <input
                        type="text"
                        value={customOtherIngName}
                        onChange={(e) => setCustomOtherIngName(e.target.value)}
                        placeholder="Or type any other ingredient..."
                        className="flex-1 px-4 py-3 bg-[#F6F7F5] rounded-full text-[13px] font-medium text-[#141715] placeholder:text-[#8D928B] outline-none"
                      />
                      <button type="submit" className={BTN_PRIMARY}>
                        Add
                      </button>
                    </form>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ===============================================================
                DRAGGABLE BOTTOM SHEET: FOOD DETAIL / STORAGE GUIDE
               =============================================================== */}
            <AnimatePresence>
              {editingFridgeItem && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: IOS_EASE }}
                  className="fixed inset-0 max-w-[480px] mx-auto z-40 bg-black/30 backdrop-blur-xs flex items-end"
                >
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.28, ease: IOS_EASE }}
                    drag="y"
                    dragConstraints={{ top: 0, bottom: 260 }}
                    dragElastic={0.15}
                    onDragEnd={(_, info) => {
                      if (info.offset.y > 80) {
                        setEditingFridgeItem(null);
                      }
                    }}
                    className="w-full bg-white rounded-t-[28px] p-6 space-y-4 shadow-2xl"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-full bg-[#F6F7F5] flex items-center justify-center text-3xl">
                          {editingFridgeItem.emoji}
                        </div>
                        <div>
                          <h3 className={T_CARD_TITLE}>
                            {editingFridgeItem.name}
                          </h3>
                          <span className={T_META}>
                            Added {editingFridgeItem.dateAdded} · Expires{" "}
                            {editingFridgeItem.expirationDate}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => setEditingFridgeItem(null)}
                        className={BTN_ICON_CIRCLE}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-[13px] text-[#5C615B] bg-[#F6F7F5] rounded-[18px] p-4 leading-relaxed">
                      <strong className="text-[#141715]">Storage Guide:</strong>{" "}
                      {editingFridgeItem.storageTip}
                    </p>

                    <div className="flex items-center justify-between bg-[#F6F7F5] rounded-[18px] px-4 py-3">
                      <span className={T_ITEM_NAME}>Storage Location</span>
                      <button
                        onClick={() =>
                          toggleFridgeItemZone(editingFridgeItem.id)
                        }
                        className={BTN_PILL_ACTIVE}
                      >
                        Switch to{" "}
                        {editingFridgeItem.zone === "refrigerated"
                          ? `Frozen (${editingFridgeItem.frozenShelfLifeDays}d)`
                          : `Refrigerated (${editingFridgeItem.shelfLifeDays}d)`}
                      </button>
                    </div>

                    <button
                      onClick={() => setEditingFridgeItem(null)}
                      className={`w-full ${BTN_PRIMARY}`}
                    >
                      Done
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ===============================================================
                IMPORT SCREENS (#3 IMPORT HUB, #4 SCAN, #5 PHOTO, #6 MANUAL, #7 FOOD INFO)
               =============================================================== */}
            <AnimatePresence>
              {importScreen !== "closed" && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.24, ease: IOS_EASE }}
                  className="fixed inset-0 max-w-[480px] mx-auto z-40 bg-white flex flex-col"
                >
                  {importScreen === "hub" && (
                    <div className="flex-1 overflow-y-auto px-5 pt-[max(16px,env(safe-area-inset-top))] md:pt-[52px] pb-[max(28px,env(safe-area-inset-bottom))] space-y-4 no-scrollbar flex flex-col">
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => setImportScreen("closed")}
                          className={BTN_ICON_CIRCLE}
                          aria-label="Back"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <div className="w-9" />
                      </div>

                      <div>
                        <h1 className={T_PAGE_TITLE}>Add to Fridge</h1>
                      </div>

                      <div className="space-y-6 flex-1 flex flex-col">
                        {/* Primary Hero Entry Actions (Clearly Elevated Above Recent Entries) */}
                        <div className="space-y-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              setCameraMode("scan");
                              setImportScreen("scan");
                            }}
                            className="w-full bg-[#F6F7F5] hover:bg-[#EFF1EC] active:scale-[0.99] rounded-[22px] px-4 py-4 flex items-center justify-between gap-3 text-left transition cursor-pointer"
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <span className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-[#141715] shrink-0">
                                <Camera className="w-5 h-5" strokeWidth={2} />
                              </span>
                              <span className="text-[16px] font-semibold text-[#141715] tracking-[-0.01em]">
                                Scan or Take Photo
                              </span>
                            </div>
                            <ChevronRight className="w-4 h-4 text-[#6E736D] shrink-0" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setImportScreen("manual")}
                            className="w-full bg-[#F6F7F5] hover:bg-[#EFF1EC] active:scale-[0.99] rounded-[22px] px-4 py-4 flex items-center justify-between gap-3 text-left transition cursor-pointer"
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <span className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-[#141715] shrink-0">
                                <Search className="w-5 h-5" strokeWidth={2} />
                              </span>
                              <span className="text-[16px] font-semibold text-[#141715] tracking-[-0.01em]">
                                Manual Entry
                              </span>
                            </div>
                            <ChevronRight className="w-4 h-4 text-[#6E736D] shrink-0" />
                          </button>
                        </div>

                        {/* Quiet Subordinate Recent Entries Shortcuts */}
                        <div className="space-y-2.5 pt-4 border-t border-[#EFEFE9]">
                          <div className="px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9BA099]">
                            Recent Entries
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {RECENT_ENTRIES.map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => openFoodInfoSheet(item)}
                                className="bg-[#F6F7F5] hover:bg-[#EFF1EC] active:scale-[0.98] rounded-full pl-1.5 pr-3 py-1 inline-flex items-center gap-1.5 transition cursor-pointer"
                              >
                                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[13px] shrink-0">
                                  {item.emoji}
                                </span>
                                <span className="text-[12px] font-medium text-[#5C615B]">
                                  {item.name}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* REAL MOBILE CAMERA SCREEN (WebRTC Live Feed + Native Capture Fallback) */}
                  {importScreen === "scan" && (
                    <div className="flex-1 bg-[#0B0D0C] text-white flex flex-col justify-between relative overflow-hidden">
                      {/* Hidden Gallery Picker */}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                      {/* Hidden Native System Camera Capture Fallback (works even on HTTP/iOS/Android) */}
                      <input
                        ref={nativeCameraInputRef}
                        type="file"
                        accept="image/*"
                        capture="environment"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                      {/* Hidden Canvas for Real Frame Capture */}
                      <canvas ref={canvasRef} className="hidden" />

                      {/* Live Full-Bleed Camera Video Stream */}
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                          cameraStatus === "live" ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      {/* Shutter Flash Feedback */}
                      {shutterFlash && (
                        <div className="absolute inset-0 bg-white/80 z-30 pointer-events-none" />
                      )}

                      {/* Top Camera Controls */}
                      <div className="relative z-20 pt-[max(16px,env(safe-area-inset-top))] md:pt-[52px] px-5 flex items-center justify-between">
                        <button
                          onClick={() => setImportScreen("hub")}
                          className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center active:scale-90 transition cursor-pointer"
                          aria-label="Close camera"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              setCameraFacing((prev) =>
                                prev === "environment" ? "user" : "environment"
                              )
                            }
                            className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center active:scale-90 transition cursor-pointer"
                            aria-label="Flip camera"
                          >
                            <RefreshCw className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => fileInputRef.current?.click()}
                            className="h-10 px-4 rounded-full bg-black/45 backdrop-blur-md text-white text-[12px] font-semibold inline-flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Gallery</span>
                          </button>
                        </div>
                      </div>

                      {/* Center Real Viewfinder Frame */}
                      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
                        {cameraStatus === "unavailable" ? (
                          <div className="bg-white/10 backdrop-blur-xl rounded-[24px] p-6 max-w-[280px] text-center space-y-3 border border-white/15">
                            <div className="w-12 h-12 rounded-full bg-white/15 mx-auto flex items-center justify-center">
                              <Camera className="w-5 h-5 text-white" />
                            </div>
                            <div className="text-[14px] font-semibold text-white">
                              Ready to Capture
                            </div>
                            <p className="text-[12px] text-white/75 leading-relaxed">
                              {cameraErrorMsg ||
                                "Tap the shutter button to open your phone camera and take a photo."}
                            </p>
                          </div>
                        ) : cameraMode === "scan" ? (
                          <div className="w-full max-w-[290px] h-52 relative flex items-center justify-center rounded-[20px] border border-white/35 overflow-hidden">
                            <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-white rounded-tl-[12px]" />
                            <span className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-white rounded-tr-[12px]" />
                            <span className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-white rounded-bl-[12px]" />
                            <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-white rounded-br-[12px]" />
                            <div className="w-full h-[2px] bg-white/85 shadow-[0_0_12px_rgba(255,255,255,0.85)] absolute animate-scan" />
                            {cameraStatus === "starting" && (
                              <span className="text-[12px] text-white/75 font-medium">
                                Starting camera...
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="w-64 h-64 relative flex items-center justify-center">
                            <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-white rounded-tl-[10px]" />
                            <span className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-white rounded-tr-[10px]" />
                            <span className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-white rounded-bl-[10px]" />
                            <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-white rounded-br-[10px]" />
                            {cameraStatus === "starting" && (
                              <span className="text-[12px] text-white/75 font-medium">
                                Starting camera...
                              </span>
                            )}
                          </div>
                        )}

                        <div className="mt-5 px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-md text-white/90 text-[12px] font-medium">
                          {cameraMode === "scan"
                            ? "Point at barcode or food item"
                            : "Frame your food item and capture"}
                        </div>
                      </div>

                      {/* Bottom Shutter & Real Captured Photos Strip */}
                      <div className="relative z-20 bg-gradient-to-t from-black/90 via-black/70 to-transparent pt-6 pb-[max(20px,env(safe-area-inset-bottom))] px-5 space-y-5">
                        <div className="flex flex-col items-center gap-4">
                          {/* Mode Switcher */}
                          <div className="bg-white/15 backdrop-blur-md p-1 rounded-full flex items-center gap-1">
                            {(["scan", "photo"] as const).map((m) => (
                              <button
                                key={m}
                                onClick={() => setCameraMode(m)}
                                className={
                                  cameraMode === m
                                    ? "bg-white text-[#141715] text-[12px] font-semibold px-4 py-1 rounded-full capitalize cursor-pointer transition"
                                    : "text-white/75 text-[12px] font-medium px-4 py-1 rounded-full capitalize cursor-pointer transition"
                                }
                              >
                                {m}
                              </button>
                            ))}
                          </div>

                          {/* Real Camera Shutter Button */}
                          <button
                            onClick={handleCaptureRealPhoto}
                            aria-label="Take photo"
                            className="w-[70px] h-[70px] rounded-full border-[4px] border-white p-1 flex items-center justify-center active:scale-92 transition cursor-pointer"
                          >
                            <span className="w-full h-full rounded-full bg-white block" />
                          </button>
                        </div>

                        {/* Captured Photos Strip */}
                        {capturedPhotos.length > 0 && (
                          <div className="space-y-2">
                            <div className="text-[11px] font-medium text-white/65">
                              Recent Captures
                            </div>
                            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                              {capturedPhotos.map((photoUrl, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => {
                                    setUploadedPhotoUrl(photoUrl);
                                    openFoodInfoSheet(CATALOG_ITEMS[1]);
                                  }}
                                  className="w-12 h-12 rounded-[12px] overflow-hidden shrink-0 ring-1 ring-white/25 cursor-pointer"
                                >
                                  <img
                                    src={photoUrl}
                                    alt={`Capture ${idx + 1}`}
                                    className="w-full h-full object-cover"
                                  />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {importScreen === "manual" && (
                    <div className="flex-1 overflow-y-auto px-5 pt-[max(16px,env(safe-area-inset-top))] md:pt-[52px] pb-[max(28px,env(safe-area-inset-bottom))] flex flex-col no-scrollbar space-y-4">
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => setImportScreen("hub")}
                          className={BTN_ICON_CIRCLE}
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <div className="w-9" />
                      </div>

                      <div>
                        <h1 className={T_PAGE_TITLE}>Manual Entry</h1>
                      </div>

                      <div className={`${FRIDGE_FRAME_CLS} justify-between`}>
                        <div className="space-y-4">
                          <div className="bg-[#F6F7F5] rounded-full px-4 py-2.5 flex items-center gap-2.5">
                            <Search className="w-4 h-4 text-[#8D928B] shrink-0" />
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              placeholder="Search for food"
                              className="flex-1 bg-transparent text-[14px] text-[#141715] placeholder:text-[#9BA099] outline-none"
                            />
                            {searchQuery && (
                              <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                className="text-[#8D928B] hover:text-[#141715] cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            )}
                          </div>

                          <div className="bg-[#F6F7F5] p-1 rounded-full grid grid-cols-4 gap-1">
                            {(
                              ["All", "Staples", "Produce", "Protein"] as const
                            ).map((cat) => (
                              <button
                                key={cat}
                                onClick={() => setManualCategory(cat)}
                                className={
                                  manualCategory === cat
                                    ? "py-1.5 rounded-full bg-[#181B19] text-white text-[12px] font-semibold cursor-pointer transition"
                                    : "py-1.5 rounded-full text-[12px] font-medium text-[#7E837D] hover:text-[#141715] cursor-pointer transition"
                                }
                              >
                                {cat}
                              </button>
                            ))}
                          </div>

                          {/* Calm Unified Subordinate Food Pills */}
                          <div className="space-y-2.5 pt-1">
                            <div className="px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8D928B]">
                              {manualCategory === "All"
                                ? "All Groceries"
                                : manualCategory}
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {filteredCatalog.map((item) => (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() =>
                                    openFoodInfoSheet(item, defaultZoneFilter)
                                  }
                                  className="bg-[#F6F7F5] hover:bg-[#EFF1EC] active:scale-[0.98] rounded-full pl-1.5 pr-3.5 py-1.5 inline-flex items-center gap-2 transition cursor-pointer"
                                >
                                  <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[15px] shrink-0">
                                    {item.emoji}
                                  </span>
                                  <span className="text-[12.5px] font-medium text-[#4A4F49]">
                                    {item.name}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="bg-[#F6F7F5] p-1.5 rounded-full grid grid-cols-2 gap-1.5 mt-4">
                          <button
                            onClick={() => setDefaultZoneFilter("refrigerated")}
                            className={
                              defaultZoneFilter === "refrigerated"
                                ? "py-2.5 rounded-full bg-[#181B19] text-white text-[13px] font-semibold cursor-pointer transition"
                                : "py-2.5 rounded-full text-[13px] font-medium text-[#7E837D] cursor-pointer transition"
                            }
                          >
                            Refrigerated
                          </button>
                          <button
                            onClick={() => setDefaultZoneFilter("frozen")}
                            className={
                              defaultZoneFilter === "frozen"
                                ? "py-2.5 rounded-full bg-[#181B19] text-white text-[13px] font-semibold cursor-pointer transition"
                                : "py-2.5 rounded-full text-[13px] font-medium text-[#7E837D] cursor-pointer transition"
                            }
                          >
                            Frozen
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SCREEN #7: FOOD INFORMATION BOTTOM SHEET */}
                  <AnimatePresence>
                    {selectedCatalogItem && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: IOS_EASE }}
                        className="fixed inset-0 max-w-[480px] mx-auto z-50 bg-black/30 backdrop-blur-xs flex items-end"
                      >
                        <motion.div
                          initial={{ y: "100%" }}
                          animate={{ y: 0 }}
                          exit={{ y: "100%" }}
                          transition={{ duration: 0.28, ease: IOS_EASE }}
                          drag="y"
                          dragConstraints={{ top: 0, bottom: 260 }}
                          dragElastic={0.15}
                          onDragEnd={(_, info) => {
                            if (info.offset.y > 80) {
                              setSelectedCatalogItem(null);
                            }
                          }}
                          className="w-full bg-white rounded-t-[28px] p-6 space-y-3.5 shadow-2xl"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              {uploadedPhotoUrl ? (
                                <img
                                  src={uploadedPhotoUrl}
                                  alt={selectedCatalogItem.name}
                                  className="w-12 h-12 rounded-full object-cover bg-[#F6F7F5]"
                                />
                              ) : (
                                <div className="w-11 h-11 rounded-full bg-[#F6F7F5] flex items-center justify-center text-2xl">
                                  {selectedCatalogItem.emoji}
                                </div>
                              )}
                              <div>
                                <h3 className="text-[18px] font-bold text-[#141715]">
                                  {selectedCatalogItem.name}
                                </h3>
                                {uploadedPhotoUrl && (
                                  <span className="text-[11px] text-[#7E837D]">
                                    Captured from camera
                                  </span>
                                )}
                              </div>
                            </div>
                            <button
                              onClick={() => setSelectedCatalogItem(null)}
                              className={BTN_ICON_CIRCLE}
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>

                          <div
                            className={`${CARD_CLS} py-3 flex items-center justify-between`}
                          >
                            <span className={T_ITEM_NAME}>Servings</span>
                            {renderStepperCapsule(
                              draftServings,
                              () =>
                                setDraftServings(Math.max(1, draftServings - 1)),
                              () => setDraftServings(draftServings + 1)
                            )}
                          </div>

                          <div
                            className={`${CARD_CLS} py-3 flex items-center justify-between`}
                          >
                            <span className={T_ITEM_NAME}>
                              Storage Location
                            </span>
                            <div className="bg-white p-1 rounded-full flex items-center gap-1">
                              <button
                                onClick={() => {
                                  setDraftZone("refrigerated");
                                  setDraftShelfLife(
                                    selectedCatalogItem.defaultShelfLifeRefrigerated
                                  );
                                }}
                                className={
                                  draftZone === "refrigerated"
                                    ? BTN_PILL_DARK
                                    : "px-3 py-1 text-[12px] font-medium text-[#7E837D] cursor-pointer"
                                }
                              >
                                Refrigerated
                              </button>
                              <button
                                onClick={() => {
                                  setDraftZone("frozen");
                                  setDraftShelfLife(
                                    selectedCatalogItem.defaultShelfLifeFrozen
                                  );
                                }}
                                className={
                                  draftZone === "frozen"
                                    ? BTN_PILL_DARK
                                    : "px-3 py-1 text-[12px] font-medium text-[#7E837D] cursor-pointer"
                                }
                              >
                                Frozen
                              </button>
                            </div>
                          </div>

                          <div className={`${CARD_CLS} space-y-2.5`}>
                            <div className="flex items-center justify-between">
                              <span className={T_ITEM_NAME}>Shelf Life</span>
                              <span className={T_META}>
                                {draftShelfLife} days
                              </span>
                            </div>
                            <div className="h-[1px] bg-[#E8EAE5]" />
                            <div className="flex items-center justify-between">
                              <span className={T_ITEM_NAME}>Date Added</span>
                              <span className={T_META}>
                                {selectedCatalogItem.dateAdded}
                              </span>
                            </div>
                            <div className="h-[1px] bg-[#E8EAE5]" />
                            <div className="flex items-center justify-between">
                              <span className={T_ITEM_NAME}>
                                Expiration Date
                              </span>
                              <span className={T_META}>
                                {selectedCatalogItem.expirationDate}
                              </span>
                            </div>
                          </div>

                          <button
                            onClick={confirmAddCatalogItem}
                            className={`w-full ${BTN_PRIMARY}`}
                          >
                            Confirm &amp; Add to My Fridge
                          </button>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* =============================================================
                  FULL-SCREEN ADD TO LIST OVERLAY (Matched to Add to Fridge UI)
                 ============================================================= */}
              {addToListOpen && (
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ duration: 0.28, ease: IOS_EASE }}
                  className="fixed inset-0 z-50 max-w-[480px] mx-auto bg-white flex flex-col pt-[max(18px,env(safe-area-inset-top))] pb-[max(24px,env(safe-area-inset-bottom))] overflow-hidden"
                >
                  <div className="px-5 flex items-center justify-between">
                    <button
                      onClick={() => setAddToListOpen(false)}
                      className={BTN_ICON_CIRCLE}
                      aria-label="Back to Suggested List"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="w-9" />
                  </div>

                  <div className="flex-1 overflow-y-auto px-5 pt-4 pb-6 space-y-5 no-scrollbar">
                    <div>
                      <h1 className={T_PAGE_TITLE}>Browse Foods</h1>
                    </div>

                    {/* Search + Quick Custom Add */}
                    <form
                      onSubmit={handleCreateCustomListItem}
                      className="space-y-2.5"
                    >
                      <div className="bg-[#F6F7F5] rounded-full px-4 py-2.5 flex items-center gap-2.5">
                        <Search className="w-4 h-4 text-[#8D928B] shrink-0" />
                        <input
                          type="text"
                          value={addToListSearch}
                          onChange={(e) => setAddToListSearch(e.target.value)}
                          placeholder="Search or enter custom food..."
                          className="flex-1 bg-transparent text-[14px] text-[#141715] placeholder:text-[#9BA099] outline-none"
                        />
                        {addToListSearch && (
                          <button
                            type="button"
                            onClick={() => setAddToListSearch("")}
                            className="text-[#8D928B] hover:text-[#141715] cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      {addToListSearch.trim() && (
                        <button
                          type="submit"
                          className="w-full bg-[#F6F7F5] hover:bg-[#EFF1EC] active:scale-[0.99] rounded-[18px] px-4 py-3 flex items-center justify-between text-left transition cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#141715] shrink-0">
                              <Plus className="w-4 h-4" />
                            </span>
                            <span className="text-[13px] font-semibold text-[#141715] truncate">
                              Add &ldquo;{addToListSearch.trim()}&rdquo; to{" "}
                              {addToListCategory === "All"
                                ? "Produce"
                                : addToListCategory}
                            </span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#A3A8A1] shrink-0" />
                        </button>
                      )}
                    </form>

                    {/* Unified Category Filter Pills */}
                    <div className="flex overflow-x-auto gap-2 no-scrollbar pb-0.5">
                      {(
                        [
                          { key: "All", label: "All" },
                          { key: "Staples", label: "Staples" },
                          { key: "Produce", label: "Produce" },
                          { key: "Protein", label: "Protein" },
                          {
                            key: "Drinks & Condiments",
                            label: "Drinks & More",
                          },
                        ] as const
                      ).map((tab) => {
                        const active = addToListCategory === tab.key;
                        return (
                          <button
                            key={tab.key}
                            type="button"
                            onClick={() => setAddToListCategory(tab.key)}
                            className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold shrink-0 transition cursor-pointer ${
                              active
                                ? "bg-[#181B19] text-white"
                                : "bg-[#F6F7F5] text-[#6E736D] hover:bg-[#EFF1EC]"
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Calm Unified Subordinate Food Pills (Matching Add to Fridge & My Week) */}
                    <div className="space-y-2.5">
                      <div className="px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8D928B]">
                        {addToListCategory === "All"
                          ? "All Groceries"
                          : addToListCategory}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {filteredAddToListCatalog.map((option) => {
                          const isSelected = Boolean(
                            suggestedCheckedMap[option.id]
                          );
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => handleToggleAddToListItem(option)}
                              className={`rounded-full pl-1.5 pr-3.5 py-1.5 inline-flex items-center gap-2 active:scale-[0.98] transition cursor-pointer ${
                                isSelected
                                  ? "bg-[#EFF4EA]"
                                  : "bg-[#F6F7F5] hover:bg-[#EFF1EC]"
                              }`}
                            >
                              <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[15px] shrink-0">
                                {option.emoji}
                              </span>
                              <span
                                className={`text-[12.5px] font-medium ${
                                  isSelected
                                    ? "text-[#141715]"
                                    : "text-[#4A4F49]"
                                }`}
                              >
                                {option.name}
                              </span>
                              {isSelected && (
                                <Check
                                  className="w-3.5 h-3.5 text-[#5E8D3B]"
                                  strokeWidth={2.5}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pt-3 border-t border-[#EFEFE9]">
                    <button
                      type="button"
                      onClick={() => setAddToListOpen(false)}
                      className={`w-full ${BTN_PRIMARY}`}
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ===============================================================
                ULTRA-CLEAN MINIMALIST FLOATING BOTTOM NAVIGATION DOCK
               =============================================================== */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed bottom-0 inset-x-0 z-30 max-w-[480px] mx-auto px-5 pb-[max(14px,env(safe-area-inset-bottom))] md:pb-[20px] pt-2 pointer-events-none"
            >
              <nav className="pointer-events-auto bg-white/92 backdrop-blur-xl rounded-full p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-black/[0.04] grid grid-cols-4 gap-1">
                {[
                  { id: "week", label: "Week", icon: Calendar },
                  {
                    id: "fridge",
                    label: "Fridge",
                    icon: Refrigerator,
                    badge: urgentCount,
                  },
                  { id: "list", label: "Guide", icon: ClipboardList },
                  { id: "me", label: "Me", icon: User },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setImportScreen("closed");
                        setAddToListOpen(false);
                        setSelectedCatalogItem(null);
                        setEditingFridgeItem(null);
                        setShowRecipeMealMenu(false);
                        setShowOtherIngredientModal(false);
                        setOpenDropdownKey(null);
                        setWeekSubScreen("overview");
                        setMeSubScreen("menu");
                        setActiveTab(tab.id as ActiveTab);
                      }}
                      className="relative py-2 rounded-full flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-transform cursor-pointer"
                    >
                      {isActive && (
                        <motion.div
                          layoutId="modern-nav-active-pill"
                          transition={{ duration: 0.25, ease: IOS_EASE }}
                          className="absolute inset-0 bg-[#181B19] rounded-full"
                        />
                      )}
                      <div className="relative z-10 flex items-center justify-center">
                        <Icon
                          strokeWidth={isActive ? 2.2 : 1.8}
                          className={`w-[18px] h-[18px] transition-colors duration-200 ${
                            isActive
                              ? "text-white"
                              : "text-[#8D928B] hover:text-[#141715]"
                          }`}
                        />
                        {tab.badge ? (
                          <span
                            className={`-top-1.5 -right-2.5 absolute min-w-[15px] h-[15px] px-1 rounded-full bg-[#D6453A] text-white text-[9px] font-bold flex items-center justify-center ring-2 ${
                              isActive ? "ring-[#181B19]" : "ring-white"
                            }`}
                          >
                            {tab.badge}
                          </span>
                        ) : null}
                      </div>
                      <span
                        className={`relative z-10 text-[10px] tracking-tight transition-colors duration-200 ${
                          isActive
                            ? "font-semibold text-white"
                            : "font-medium text-[#8D928B]"
                        }`}
                      >
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </motion.div>
          </>
        )}
          </div>

          {/* Home Indicator Bar (Desktop mockup only; hidden on real phones) */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute bottom-[7px] left-1/2 -translate-x-1/2 z-[60] w-[124px] h-[4.5px] rounded-full bg-[#141715]/20"
          />
        </div>
      </div>
    </div>
  );
}
