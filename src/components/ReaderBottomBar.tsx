import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ReaderBottomBarProps {
  currentPage: number;
  totalPages: number;
  onPrevChapter: () => void;
  onNextChapter: () => void;
}

export function ReaderBottomBar({
  currentPage,
  totalPages,
  onPrevChapter,
  onNextChapter,
}: ReaderBottomBarProps) {
  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        {/* Prev Chapter */}
        <TouchableOpacity onPress={onPrevChapter} style={styles.prevButton} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={16} color="#FF6A1A" />
          <Text style={styles.prevText}>PREV CH</Text>
        </TouchableOpacity>

        {/* Page indicator */}
        <Text style={styles.pageIndicator}>
          PAGE {currentPage}/{totalPages}
        </Text>

        {/* Next Chapter */}
        <TouchableOpacity onPress={onNextChapter} style={styles.nextButton} activeOpacity={0.8}>
          <Text style={styles.nextText}>NEXT CH</Text>
          <Ionicons name="chevron-forward" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    
  },
  prevButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  prevText: {
    color: '#FF6A1A',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  pageIndicator: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FF6A1A',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  nextText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
