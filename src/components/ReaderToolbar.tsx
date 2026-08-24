import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { cssInterop } from "nativewind";

cssInterop(BlurView, { className: "style" });

interface ToolbarAction {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  isActive?: boolean;
  onPress?: () => void;
}

interface ReaderToolbarProps {
  nightMode: boolean;
  isBookmarked: boolean;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onToggleNight?: () => void;
  onBookmark?: () => void;
  onColorDrop?: () => void;
  onBrightness?: () => void;
  onFullscreen?: () => void;
  onRotate?: () => void;
  onShare?: () => void;
  onDownload?: () => void;
  onPageNav?: () => void;
}

export function ReaderToolbar({
  nightMode,
  isBookmarked,
  onZoomIn,
  onZoomOut,
  onToggleNight,
  onBookmark,
  onColorDrop,
  onBrightness,
  onFullscreen,
  onRotate,
  onShare,
  onDownload,
  onPageNav,
}: ReaderToolbarProps) {
  const actions: ToolbarAction[] = [
    { icon: "add", onPress: onZoomIn },
    { icon: "remove", onPress: onZoomOut },
    { icon: "moon", isActive: nightMode, onPress: onToggleNight },
    {
      icon: isBookmarked ? "bookmark" : "bookmark-outline",
      onPress: onBookmark,
    },
    { icon: "water-outline", onPress: onColorDrop },
    { icon: "sunny-outline", onPress: onBrightness },
    { icon: "expand-outline", onPress: onFullscreen },
    { icon: "refresh-outline", onPress: onRotate },
    { icon: "share-social-outline", onPress: onShare },
    { icon: "download-outline", isActive: true, onPress: onDownload },
    { icon: "swap-vertical-outline", onPress: onPageNav },
  ];

  return (
    <BlurView
      intensity={60}
      
      className="absolute right-[12px] top-[18%] gap-1.5 z-10 bg-[rgba(15,15,15,0.05)] p-2.5 border border-white/10 rounded-[20px] overflow-hidden"
    >
      {actions.map((action, index) => (
        <TouchableOpacity
          key={`${action.icon}-${index}`}
          className={`w-[44px] h-[44px] rounded-[14px] border border-white/10 items-center justify-center ${
            action.isActive ? "bg-accentPrimary" : "bg-[#1e1e1e]"
          }`}
          onPress={action.onPress}
          activeOpacity={0.7}
        >
          <Ionicons
            name={action.icon}
            size={20}
            color={action.isActive ? "#FFFFFF" : "rgba(255,255,255,0.85)"}
          />
        </TouchableOpacity>
      ))}
    </BlurView>
  );
}
