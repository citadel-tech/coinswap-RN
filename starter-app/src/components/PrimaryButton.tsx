import React from 'react'
import { Pressable, StyleSheet, Text } from 'react-native'

type PrimaryButtonProps = {
  title: string
  onPress: () => void | Promise<void>
  disabled?: boolean
}

export function PrimaryButton({ title, onPress, disabled = false }: PrimaryButtonProps): React.JSX.Element {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        disabled ? styles.disabled : null,
        pressed && !disabled ? styles.pressed : null,
      ]}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: '#3b82f6',
    borderRadius: 10,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  disabled: {
    backgroundColor: '#64748b',
  },
  pressed: {
    opacity: 0.85,
  },
  title: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
})
