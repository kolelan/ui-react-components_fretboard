import React, { useState } from 'react';
import styles from './Controls.module.css';

const Controls = ({ props, updateProps }) => {
    const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const intervals = ['1', 'b2', '2', 'b3', '3', '4', 'b5', '5', 'b6', '6', 'b7', '7'];

    const [selectedInterval, setSelectedInterval] = useState('default');
    const [selectedString, setSelectedString] = useState(1);

    const handleChange = (key, value) => {
        updateProps({ [key]: value });
    };

    const handleStringChange = (stringNumber, key, value) => {
        const updatedStrings = props.strings.map(string =>
            string.number === stringNumber
                ? { ...string, [key]: value }
                : string
        );
        updateProps({ strings: updatedStrings });
    };

    const handleNoteConfigChange = (configKey, value, interval = selectedInterval) => {
        const updatedConfigs = { ...props.noteConfigs };

        if (!updatedConfigs[interval]) {
            updatedConfigs[interval] = {};
        }

        updatedConfigs[interval][configKey] = value;
        updateProps({ noteConfigs: updatedConfigs });
    };

    const handleBarLabelConfigChange = (configKey, value) => {
        updateProps({
            barLabelConfig: {
                ...props.barLabelConfig,
                [configKey]: value
            }
        });
    };

    const handleStringLabelConfigChange = (configKey, value) => {
        updateProps({
            stringLabelConfig: {
                ...props.stringLabelConfig,
                [configKey]: value
            }
        });
    };

    const handleStringBarLabelConfigChange = (stringNumber, configKey, value) => {
        const updatedStrings = props.strings.map(string =>
            string.number === stringNumber
                ? { 
                    ...string, 
                    barLabelConfig: {
                        ...string.barLabelConfig,
                        [configKey]: value
                    }
                }
                : string
        );
        updateProps({ strings: updatedStrings });
    };

    const getCurrentConfigValue = (configKey, interval = selectedInterval) => {
        if (interval === 'default') {
            return props.noteConfigs.default?.[configKey] ?? '';
        }
        return props.noteConfigs[interval]?.[configKey] ?? '';
    };

    const getCurrentStringValue = (stringNumber, key) => {
        const string = props.strings.find(s => s.number === stringNumber);
        return string ? string[key] : '';
    };

    const getCurrentStringBarLabelConfigValue = (stringNumber, configKey) => {
        const string = props.strings.find(s => s.number === stringNumber);
        return string?.barLabelConfig?.[configKey] ?? '';
    };

    // Функции для управления зажатыми нотами
    const getStringPressedNotes = (stringNumber) => {
        return props.pressed?.[stringNumber] || [];
    };

    const addPressedNote = (stringNumber, fret, finger = 1) => {
        const currentPressed = { ...props.pressed };
        if (!currentPressed[stringNumber]) {
            currentPressed[stringNumber] = [];
        }
        
        // Проверяем, не зажат ли уже этот лад
        const existingIndex = currentPressed[stringNumber].findIndex(p => p.fret === fret);
        if (existingIndex === -1) {
            currentPressed[stringNumber].push({ fret, funger: finger });
        }
        
        updateProps({ pressed: currentPressed });
    };

    const removePressedNote = (stringNumber, fret) => {
        const currentPressed = { ...props.pressed };
        if (currentPressed[stringNumber]) {
            currentPressed[stringNumber] = currentPressed[stringNumber].filter(p => p.fret !== fret);
        }
        updateProps({ pressed: currentPressed });
    };

    const updatePressedNoteFinger = (stringNumber, fret, finger) => {
        const currentPressed = { ...props.pressed };
        if (currentPressed[stringNumber]) {
            const noteIndex = currentPressed[stringNumber].findIndex(p => p.fret === fret);
            if (noteIndex !== -1) {
                currentPressed[stringNumber][noteIndex].funger = finger;
            }
        }
        updateProps({ pressed: currentPressed });
    };

    const getStringStartOffset = (stringNumber) => {
        return getCurrentStringValue(stringNumber, 'startOffset') || 0;
    };

    const setStringStartOffset = (stringNumber, offset) => {
        handleStringChange(stringNumber, 'startOffset', offset);
    };

    // Функция для копирования зажатых нот между струнами
    const copyPressedNotesToAllStrings = (sourceString) => {
        const sourceNotes = getStringPressedNotes(sourceString);
        const currentPressed = { ...props.pressed };
        
        props.strings.forEach(string => {
            if (string.number !== sourceString) {
                currentPressed[string.number] = [...sourceNotes];
            }
        });
        
        updateProps({ pressed: currentPressed });
    };

    // Функция для копирования зажатых нот с одной струны на другую
    const copyPressedNotesToSelectedString = (sourceString) => {
        const sourceNotes = getStringPressedNotes(sourceString);
        const currentPressed = { ...props.pressed };
        currentPressed[selectedString] = [...sourceNotes];
        updateProps({ pressed: currentPressed });
    };

    return (
        <div className={styles.controls}>
            <h2>FretBoard Controls</h2>

            <div className={styles.sectionDivider}>
                <h3>Global Settings</h3>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Tonic:</label>
                <select
                    value={props.tonic}
                    onChange={(e) => handleChange('tonic', e.target.value)}
                >
                    {notes.map(note => (
                        <option key={note} value={note}>{note}</option>
                    ))}
                </select>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Fretboard Length:</label>
                <input
                    type="range"
                    min="300"
                    max="1000"
                    value={props.size}
                    onChange={(e) => handleChange('size', parseInt(e.target.value))}
                />
                <span>{props.size}px</span>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Frets Count:</label>
                <input
                    type="range"
                    min="3"
                    max="24"
                    value={props.fretsCount}
                    onChange={(e) => handleChange('fretsCount', parseInt(e.target.value))}
                />
                <span>{props.fretsCount}</span>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Fret Color:</label>
                <input
                    type="color"
                    value={props.fretColor}
                    onChange={(e) => handleChange('fretColor', e.target.value)}
                />
            </div>

            <div className={styles.controlGroupRow}>
                <label>Fret Thickness:</label>
                <input
                    type="range"
                    min="1"
                    max="5"
                    value={props.fretThickness}
                    onChange={(e) => handleChange('fretThickness', parseInt(e.target.value))}
                />
                <span>{props.fretThickness}px</span>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Spacing Type:</label>
                <select
                    value={props.spacingType}
                    onChange={(e) => handleChange('spacingType', e.target.value)}
                >
                    <option value="fixed">Fixed</option>
                    <option value="scale">Scale-based</option>
                </select>
            </div>

            {props.spacingType === 'fixed' && (
                <div className={styles.controlGroupRow}>
                    <label>Fixed Spacing:</label>
                    <input
                        type="range"
                        min="10"
                        max="50"
                        value={props.fixedSpacing}
                        onChange={(e) => handleChange('fixedSpacing', parseInt(e.target.value))}
                    />
                    <span>{props.fixedSpacing}px</span>
                </div>
            )}

            <div className={styles.sectionDivider}>
                <h3>String Settings</h3>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Select String:</label>
                <select
                    value={selectedString}
                    onChange={(e) => setSelectedString(parseInt(e.target.value))}
                >
                    {props.strings.map(string => (
                        <option key={string.number} value={string.number}>
                            String {string.number}
                        </option>
                    ))}
                </select>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Open Note:</label>
                <select
                    value={getCurrentStringValue(selectedString, 'openNote')}
                    onChange={(e) => handleStringChange(selectedString, 'openNote', e.target.value)}
                >
                    {notes.map(note => (
                        <option key={note} value={note}>{note}</option>
                    ))}
                </select>
            </div>

            <div className={styles.controlGroupRow}>
                <label>String Color:</label>
                <input
                    type="color"
                    value={getCurrentStringValue(selectedString, 'stringColor')}
                    onChange={(e) => handleStringChange(selectedString, 'stringColor', e.target.value)}
                />
            </div>

            <div className={styles.controlGroupRow}>
                <label>String Thickness:</label>
                <input
                    type="range"
                    min="1"
                    max="10"
                    value={getCurrentStringValue(selectedString, 'stringThickness')}
                    onChange={(e) => handleStringChange(selectedString, 'stringThickness', parseInt(e.target.value))}
                />
                <span>{getCurrentStringValue(selectedString, 'stringThickness')}px</span>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Start Offset (Frets):</label>
                <input
                    type="range"
                    min="0"
                    max="5"
                    value={getStringStartOffset(selectedString)}
                    onChange={(e) => setStringStartOffset(selectedString, parseInt(e.target.value))}
                />
                <span>{getStringStartOffset(selectedString)}</span>
            </div>

            <div className={styles.sectionDivider}>
                <h3>Pressed Notes - String {selectedString}</h3>
            </div>

            {/* Отображение текущих зажатых нот для выбранной струны */}
            <div className={styles.controlGroup}>
                <label>Current Pressed Notes:</label>
                <div style={{ marginTop: '5px' }}>
                    {getStringPressedNotes(selectedString).length === 0 ? (
                        <span style={{ color: '#666' }}>No pressed notes</span>
                    ) : (
                        getStringPressedNotes(selectedString).map((note, index) => (
                            <div key={index} className={styles.controlGroupRow} style={{ marginBottom: '5px' }}>
                                <span>Fret {note.fret}</span>
                                <label>Finger:</label>
                                <select
                                    value={note.funger}
                                    onChange={(e) => updatePressedNoteFinger(selectedString, note.fret, parseInt(e.target.value))}
                                >
                                    {[1, 2, 3, 4].map(finger => (
                                        <option key={finger} value={finger}>{finger}</option>
                                    ))}
                                </select>
                                <button 
                                    onClick={() => removePressedNote(selectedString, note.fret)}
                                    style={{ marginLeft: '10px', padding: '2px 8px' }}
                                >
                                    Remove
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Добавление новых зажатых нот */}
            <div className={styles.controlGroup}>
                <label>Add Pressed Note:</label>
                <div className={styles.controlGroupRow}>
                    <label>Fret:</label>
                    <input
                        type="number"
                        min="1"
                        max={props.fretsCount}
                        placeholder="Fret number"
                        style={{ width: '80px' }}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                const fret = parseInt(e.target.value);
                                const finger = parseInt(document.getElementById(`finger-select-${selectedString}`)?.value || '1');
                                if (fret >= 1 && fret <= props.fretsCount) {
                                    addPressedNote(selectedString, fret, finger);
                                    e.target.value = '';
                                }
                            }
                        }}
                    />
                    <label>Finger:</label>
                    <select
                        id={`finger-select-${selectedString}`}
                        defaultValue="1"
                        style={{ width: '60px' }}
                    >
                        {[1, 2, 3, 4].map(finger => (
                            <option key={finger} value={finger}>{finger}</option>
                        ))}
                    </select>
                    <button
                        onClick={() => {
                            const fretInput = document.querySelector(`input[placeholder="Fret number"]`);
                            const fingerSelect = document.getElementById(`finger-select-${selectedString}`);
                            const fret = parseInt(fretInput?.value);
                            const finger = parseInt(fingerSelect?.value || '1');
                            if (fret >= 1 && fret <= props.fretsCount) {
                                addPressedNote(selectedString, fret, finger);
                                fretInput.value = '';
                            }
                        }}
                        style={{ padding: '5px 10px', marginLeft: '10px' }}
                    >
                        Add
                    </button>
                </div>
            </div>

            {/* Быстрое добавление популярных ладов */}
            <div className={styles.controlGroup}>
                <label>Quick Add:</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {[1, 2, 3, 4, 5, 7, 9, 12].map(fret => (
                        <button
                            key={fret}
                            onClick={() => {
                                const finger = parseInt(document.getElementById(`finger-select-${selectedString}`)?.value || '1');
                                addPressedNote(selectedString, fret, finger);
                            }}
                            style={{ 
                                padding: '3px 8px', 
                                fontSize: '12px',
                                backgroundColor: getStringPressedNotes(selectedString).some(n => n.fret === fret) ? '#ffcccc' : '#f0f0f0',
                                border: '1px solid #ccc',
                                borderRadius: '3px',
                                cursor: 'pointer'
                            }}
                            disabled={getStringPressedNotes(selectedString).some(n => n.fret === fret)}
                        >
                            {fret}
                        </button>
                    ))}
                </div>
            </div>

            {/* Массовые операции */}
            <div className={styles.controlGroup}>
                <label>Bulk Operations:</label>
                <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                    <button
                        onClick={() => {
                            const currentPressed = { ...props.pressed };
                            currentPressed[selectedString] = [];
                            updateProps({ pressed: currentPressed });
                        }}
                        style={{ padding: '3px 8px', fontSize: '12px' }}
                    >
                        Clear All
                    </button>
                    <button
                        onClick={() => {
                            const currentPressed = { ...props.pressed };
                            if (!currentPressed[selectedString]) {
                                currentPressed[selectedString] = [];
                            }
                            // Добавляем мажорный аккорд
                            [1, 3, 5].forEach((fret, index) => {
                                if (!currentPressed[selectedString].some(n => n.fret === fret)) {
                                    currentPressed[selectedString].push({ fret, funger: index + 1 });
                                }
                            });
                            updateProps({ pressed: currentPressed });
                        }}
                        style={{ padding: '3px 8px', fontSize: '12px' }}
                    >
                        Major Chord
                    </button>
                    <button
                        onClick={() => {
                            const currentPressed = { ...props.pressed };
                            if (!currentPressed[selectedString]) {
                                currentPressed[selectedString] = [];
                            }
                            // Добавляем минорный аккорд
                            [1, 3, 5].forEach((fret, index) => {
                                if (!currentPressed[selectedString].some(n => n.fret === fret)) {
                                    currentPressed[selectedString].push({ fret, funger: index + 1 });
                                }
                            });
                            updateProps({ pressed: currentPressed });
                        }}
                        style={{ padding: '3px 8px', fontSize: '12px' }}
                    >
                        Minor Chord
                    </button>
                    <button
                        onClick={() => {
                            const currentPressed = { ...props.pressed };
                            if (!currentPressed[selectedString]) {
                                currentPressed[selectedString] = [];
                            }
                            // Добавляем power chord
                            [1, 5].forEach((fret, index) => {
                                if (!currentPressed[selectedString].some(n => n.fret === fret)) {
                                    currentPressed[selectedString].push({ fret, funger: index + 1 });
                                }
                            });
                            updateProps({ pressed: currentPressed });
                        }}
                        style={{ padding: '3px 8px', fontSize: '12px' }}
                    >
                        Power Chord
                    </button>
                    <button
                        onClick={() => {
                            const currentPressed = { ...props.pressed };
                            if (!currentPressed[selectedString]) {
                                currentPressed[selectedString] = [];
                            }
                            // Добавляем diminished chord
                            [1, 3, 6].forEach((fret, index) => {
                                if (!currentPressed[selectedString].some(n => n.fret === fret)) {
                                    currentPressed[selectedString].push({ fret, funger: index + 1 });
                                }
                            });
                            updateProps({ pressed: currentPressed });
                        }}
                        style={{ padding: '3px 8px', fontSize: '12px' }}
                    >
                        Diminished
                    </button>
                </div>
            </div>

            {/* Копирование настроек между струнами */}
            <div className={styles.controlGroup}>
                <label>Copy Settings:</label>
                <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                    <select
                        value=""
                        onChange={(e) => {
                            if (e.target.value) {
                                copyPressedNotesToSelectedString(parseInt(e.target.value));
                                e.target.value = '';
                            }
                        }}
                        style={{ padding: '3px 8px', fontSize: '12px' }}
                    >
                        <option value="">Copy from string...</option>
                        {props.strings.filter(s => s.number !== selectedString).map(string => (
                            <option key={string.number} value={string.number}>
                                String {string.number}
                            </option>
                        ))}
                    </select>
                    <button
                        onClick={() => {
                            if (getStringPressedNotes(selectedString).length > 0) {
                                copyPressedNotesToAllStrings(selectedString);
                            }
                        }}
                        style={{ padding: '3px 8px', fontSize: '12px' }}
                        disabled={getStringPressedNotes(selectedString).length === 0}
                    >
                        Copy to All Strings
                    </button>
                </div>
            </div>

            <div className={styles.sectionDivider}>
                <h3>All Strings Pressed Notes</h3>
            </div>

            {/* Просмотр всех зажатых нот на всех струнах */}
            <div className={styles.controlGroup}>
                <label>Overview:</label>
                <div style={{ maxHeight: '200px', overflowY: 'auto', border: '1px solid #ccc', padding: '10px', backgroundColor: '#f9f9f9' }}>
                    {props.strings.map(string => {
                        const pressedNotes = getStringPressedNotes(string.number);
                        return (
                            <div key={string.number} style={{ marginBottom: '8px', padding: '5px', backgroundColor: '#fff', borderRadius: '3px' }}>
                                <strong>String {string.number} ({getCurrentStringValue(string.number, 'openNote')}):</strong>
                                {pressedNotes.length === 0 ? (
                                    <span style={{ color: '#666', marginLeft: '10px' }}>No pressed notes</span>
                                ) : (
                                    <div style={{ marginLeft: '10px' }}>
                                        {pressedNotes.map((note, index) => (
                                            <span 
                                                key={index} 
                                                style={{ 
                                                    display: 'inline-block', 
                                                    margin: '2px', 
                                                    padding: '2px 6px', 
                                                    backgroundColor: '#e3f2fd', 
                                                    borderRadius: '3px',
                                                    fontSize: '12px'
                                                }}
                                            >
                                                Fret {note.fret} (Finger {note.funger})
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Статистика зажатых нот */}
            <div className={styles.controlGroup}>
                <label>Statistics:</label>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                    {(() => {
                        const totalPressed = props.strings.reduce((total, string) => {
                            return total + getStringPressedNotes(string.number).length;
                        }, 0);
                        const stringsWithNotes = props.strings.filter(string => 
                            getStringPressedNotes(string.number).length > 0
                        ).length;
                        return (
                            <span>
                                Total pressed notes: <strong>{totalPressed}</strong> | 
                                Strings with notes: <strong>{stringsWithNotes}/{props.strings.length}</strong>
                            </span>
                        );
                    })()}
                </div>
            </div>

            {/* Глобальные операции для всех струн */}
            <div className={styles.controlGroup}>
                <label>Global Operations:</label>
                <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                    <button
                        onClick={() => {
                            const currentPressed = { ...props.pressed };
                            props.strings.forEach(string => {
                                currentPressed[string.number] = [];
                            });
                            updateProps({ pressed: currentPressed });
                        }}
                        style={{ padding: '5px 10px', fontSize: '12px', backgroundColor: '#ffebee' }}
                    >
                        Clear All Strings
                    </button>
                    <button
                        onClick={() => {
                            const currentPressed = { ...props.pressed };
                            props.strings.forEach(string => {
                                if (!currentPressed[string.number]) {
                                    currentPressed[string.number] = [];
                                }
                                // Добавляем мажорный аккорд на каждую струну
                                [1, 3, 5].forEach((fret, index) => {
                                    if (!currentPressed[string.number].some(n => n.fret === fret)) {
                                        currentPressed[string.number].push({ fret, funger: index + 1 });
                                    }
                                });
                            });
                            updateProps({ pressed: currentPressed });
                        }}
                        style={{ padding: '5px 10px', fontSize: '12px', backgroundColor: '#e8f5e8' }}
                    >
                        Major Chord All
                    </button>
                    <button
                        onClick={() => {
                            const currentPressed = { ...props.pressed };
                            props.strings.forEach(string => {
                                if (!currentPressed[string.number]) {
                                    currentPressed[string.number] = [];
                                }
                                // Добавляем минорный аккорд на каждую струну
                                [1, 3, 5].forEach((fret, index) => {
                                    if (!currentPressed[string.number].some(n => n.fret === fret)) {
                                        currentPressed[string.number].push({ fret, funger: index + 1 });
                                    }
                                });
                            });
                            updateProps({ pressed: currentPressed });
                        }}
                        style={{ padding: '5px 10px', fontSize: '12px', backgroundColor: '#fff3e0' }}
                    >
                        Minor Chord All
                    </button>
                </div>
            </div>

            <div className={styles.sectionDivider}>
                <h3>String Label Configuration</h3>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Show String Label:</label>
                <input
                    type="checkbox"
                    checked={props.stringLabelConfig?.show || false}
                    onChange={(e) => handleStringLabelConfigChange('show', e.target.checked)}
                />
            </div>

            {props.stringLabelConfig?.show && (
                <>
                    <div className={styles.controlGroupRow}>
                        <label>Label Size:</label>
                        <input
                            type="range"
                            min="10"
                            max="30"
                            value={props.stringLabelConfig.size || 20}
                            onChange={(e) => handleStringLabelConfigChange('size', parseInt(e.target.value))}
                        />
                        <span>{props.stringLabelConfig.size || 20}px</span>
                    </div>

                    <div className={styles.controlGroupRow}>
                        <label>Distance from String:</label>
                        <input
                            type="range"
                            min="-50"
                            max="0"
                            value={props.stringLabelConfig.offsetX || -30}
                            onChange={(e) => handleStringLabelConfigChange('offsetX', parseInt(e.target.value))}
                        />
                        <span>{props.stringLabelConfig.offsetX || -30}px</span>
                    </div>

                    <div className={styles.controlGroupRow}>
                        <label>Shape:</label>
                        <select
                            value={props.stringLabelConfig.shape || 'circle'}
                            onChange={(e) => handleStringLabelConfigChange('shape', e.target.value)}
                        >
                            <option value="circle">Circle</option>
                            <option value="square">Square</option>
                            <option value="none">None</option>
                        </select>
                    </div>

                    <div className={styles.controlGroupRow}>
                        <label>Background Color:</label>
                        <input
                            type="color"
                            value={props.stringLabelConfig.bgColor || '#000000'}
                            onChange={(e) => handleStringLabelConfigChange('bgColor', e.target.value)}
                        />
                    </div>

                    <div className={styles.controlGroupRow}>
                        <label>Text Color:</label>
                        <input
                            type="color"
                            value={props.stringLabelConfig.contentColor || '#ffffff'}
                            onChange={(e) => handleStringLabelConfigChange('contentColor', e.target.value)}
                        />
                    </div>
                </>
            )}

            <div className={styles.sectionDivider}>
                <h3>Note Configuration</h3>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Configure for:</label>
                <select
                    value={selectedInterval}
                    onChange={(e) => setSelectedInterval(e.target.value)}
                >
                    <option value="default">Default</option>
                    <option value="pressed">Pressed Fret</option>
                    {intervals.map(interval => (
                        <option key={interval} value={interval}>{interval}</option>
                    ))}
                </select>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Show Note:</label>
                <input
                    type="checkbox"
                    checked={getCurrentConfigValue('showNote')}
                    onChange={(e) => handleNoteConfigChange('showNote', e.target.checked)}
                />
            </div>

            <div className={styles.controlGroupRow}>
                <label>Center Note in Fret:</label>
                <input
                    type="checkbox"
                    checked={getCurrentConfigValue('centerInFret')}
                    onChange={(e) => handleNoteConfigChange('centerInFret', e.target.checked)}
                />
            </div>

            <div className={styles.controlGroupRow}>
                <label>Show Intervals Instead of Notes:</label>
                <input
                    type="checkbox"
                    checked={getCurrentConfigValue('showInterval')}
                    onChange={(e) => handleNoteConfigChange('showInterval', e.target.checked)}
                />
            </div>

            <div className={styles.controlGroupRow}>
                <label>Note Size:</label>
                <input
                    type="range"
                    min="10"
                    max="50"
                    value={getCurrentConfigValue('size') || 30}
                    onChange={(e) => handleNoteConfigChange('size', parseInt(e.target.value))}
                />
                <span>{getCurrentConfigValue('size') || 30}px</span>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Note Shape:</label>
                <select
                    value={getCurrentConfigValue('shape') || 'circle'}
                    onChange={(e) => handleNoteConfigChange('shape', e.target.value)}
                >
                    <option value="circle">Circle</option>
                    <option value="square">Square</option>
                    <option value="triangle-down">Triangle Down</option>
                    <option value="triangle-up">Triangle Up</option>
                    <option value="triangle-left">Triangle Left</option>
                    <option value="triangle-right">Triangle Right</option>
                    <option value="pentagon">Pentagon</option>
                    <option value="hexagon">Hexagon</option>
                    <option value="heptagon">Heptagon</option>
                    <option value="octagon">Octagon</option>
                    <option value="diamond">Diamond</option>
                </select>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Background Color:</label>
                <input
                    type="color"
                    value={getCurrentConfigValue('bgColor') || '#ffffff'}
                    onChange={(e) => handleNoteConfigChange('bgColor', e.target.value)}
                />
            </div>

            <div className={styles.controlGroupRow}>
                <label>Content Color:</label>
                <input
                    type="color"
                    value={getCurrentConfigValue('contentColor') || '#000000'}
                    onChange={(e) => handleNoteConfigChange('contentColor', e.target.value)}
                />
            </div>

            <div className={styles.controlGroupRow}>
                <label>Border Color:</label>
                <input
                    type="color"
                    value={getCurrentConfigValue('borderColor') || '#000000'}
                    onChange={(e) => handleNoteConfigChange('borderColor', e.target.value)}
                />
            </div>

            <div className={styles.controlGroupRow}>
                <label>Border Size:</label>
                <input
                    type="range"
                    min="0"
                    max="5"
                    value={getCurrentConfigValue('borderSize') || 1}
                    onChange={(e) => handleNoteConfigChange('borderSize', parseInt(e.target.value))}
                />
                <span>{getCurrentConfigValue('borderSize') || 1}px</span>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Border Enabled:</label>
                <input
                    type="checkbox"
                    checked={getCurrentConfigValue('borderEnabled') !== false}
                    onChange={(e) => handleNoteConfigChange('borderEnabled', e.target.checked)}
                />
            </div>

            <div className={styles.controlGroupRow}>
                <label>Show Shape:</label>
                <input
                    type="checkbox"
                    checked={getCurrentConfigValue('showShape') !== false}
                    onChange={(e) => handleNoteConfigChange('showShape', e.target.checked)}
                />
            </div>

            <div className={styles.controlGroupRow}>
                <label>Content Offset X:</label>
                <input
                    type="range"
                    min="-50"
                    max="50"
                    value={getCurrentConfigValue('contentOffsetX') || 0}
                    onChange={(e) => handleNoteConfigChange('contentOffsetX', parseInt(e.target.value))}
                />
                <span>{getCurrentConfigValue('contentOffsetX') || 0}px</span>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Content Offset Y:</label>
                <input
                    type="range"
                    min="-50"
                    max="50"
                    value={getCurrentConfigValue('contentOffsetY') || 0}
                    onChange={(e) => handleNoteConfigChange('contentOffsetY', parseInt(e.target.value))}
                />
                <span>{getCurrentConfigValue('contentOffsetY') || 0}px</span>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Content Rotation:</label>
                <input
                    type="range"
                    min="0"
                    max="360"
                    value={getCurrentConfigValue('contentRotate') || 0}
                    onChange={(e) => handleNoteConfigChange('contentRotate', parseInt(e.target.value))}
                />
                <span>{getCurrentConfigValue('contentRotate') || 0}°</span>
            </div>

            <div className={styles.sectionDivider}>
                <h3>Bar Labels Configuration - String {selectedString}</h3>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Show Bar Labels:</label>
                <input
                    type="checkbox"
                    checked={getCurrentStringBarLabelConfigValue(selectedString, 'show') || props.barLabelConfig?.show || false}
                    onChange={(e) => handleStringBarLabelConfigChange(selectedString, 'show', e.target.checked)}
                />
            </div>

            {(getCurrentStringBarLabelConfigValue(selectedString, 'show') || props.barLabelConfig?.show) && (
                <>
                    <div className={styles.controlGroup}>
                        <label>Frets to Show:</label>
                        <input
                            type="text"
                            placeholder="e.g., 3,5,7,9,12,15,17,19,21,24"
                            value={getCurrentStringBarLabelConfigValue(selectedString, 'fretsToShow') || props.barLabelConfig?.fretsToShow || ''}
                            onChange={(e) => handleStringBarLabelConfigChange(selectedString, 'fretsToShow', e.target.value)}
                        />
                        <small>Comma-separated fret numbers</small>
                    </div>

                    <div className={styles.controlGroupRow}>
                        <label>Pattern:</label>
                        <select
                            value={getCurrentStringBarLabelConfigValue(selectedString, 'pattern') || props.barLabelConfig?.pattern || 'numbers'}
                            onChange={(e) => handleStringBarLabelConfigChange(selectedString, 'pattern', e.target.value)}
                        >
                            <option value="numbers">Numbers</option>
                            <option value="dots">Dots</option>
                        </select>
                    </div>

                    <div className={styles.controlGroupRow}>
                        <label>Label Size:</label>
                        <input
                            type="range"
                            min="8"
                            max="24"
                            value={getCurrentStringBarLabelConfigValue(selectedString, 'fontSize') || props.barLabelConfig?.fontSize || 12}
                            onChange={(e) => handleStringBarLabelConfigChange(selectedString, 'fontSize', parseInt(e.target.value))}
                        />
                        <span>{getCurrentStringBarLabelConfigValue(selectedString, 'fontSize') || props.barLabelConfig?.fontSize || 12}px</span>
                    </div>

                    {(getCurrentStringBarLabelConfigValue(selectedString, 'pattern') || props.barLabelConfig?.pattern) === 'dots' && (
                        <div className={styles.controlGroupRow}>
                            <label>Dot Size:</label>
                            <input
                                type="range"
                                min="4"
                                max="16"
                                value={getCurrentStringBarLabelConfigValue(selectedString, 'dotSize') || props.barLabelConfig?.dotSize || 8}
                                onChange={(e) => handleStringBarLabelConfigChange(selectedString, 'dotSize', parseInt(e.target.value))}
                            />
                            <span>{getCurrentStringBarLabelConfigValue(selectedString, 'dotSize') || props.barLabelConfig?.dotSize || 8}px</span>
                        </div>
                    )}

                    {(getCurrentStringBarLabelConfigValue(selectedString, 'pattern') || props.barLabelConfig?.pattern) === 'dots' && (
                        <div className={styles.controlGroupRow}>
                            <label>Dot Color:</label>
                            <input
                                type="color"
                                value={getCurrentStringBarLabelConfigValue(selectedString, 'dotColor') || props.barLabelConfig?.dotColor || '#000000'}
                                onChange={(e) => handleStringBarLabelConfigChange(selectedString, 'dotColor', e.target.value)}
                            />
                        </div>
                    )}

                    <div className={styles.controlGroupRow}>
                        <label>Number Format:</label>
                        <select
                            value={getCurrentStringBarLabelConfigValue(selectedString, 'numberFormat') || props.barLabelConfig?.numberFormat || 'arabic'}
                            onChange={(e) => handleStringBarLabelConfigChange(selectedString, 'numberFormat', e.target.value)}
                        >
                            <option value="arabic">Arabic (1,2,3...)</option>
                            <option value="roman">Roman (I,II,III...)</option>
                        </select>
                    </div>

                    <div className={styles.controlGroupRow}>
                        <label>Distance from String:</label>
                        <input
                            type="range"
                            min="0"
                            max="50"
                            value={getCurrentStringBarLabelConfigValue(selectedString, 'distanceFromString') || props.barLabelConfig?.distanceFromString || 20}
                            onChange={(e) => handleStringBarLabelConfigChange(selectedString, 'distanceFromString', parseInt(e.target.value))}
                        />
                        <span>{getCurrentStringBarLabelConfigValue(selectedString, 'distanceFromString') || props.barLabelConfig?.distanceFromString || 20}px</span>
                    </div>

                    <div className={styles.controlGroupRow}>
                        <label>Position:</label>
                        <select
                            value={getCurrentStringBarLabelConfigValue(selectedString, 'position') || props.barLabelConfig?.position || 'between'}
                            onChange={(e) => handleStringBarLabelConfigChange(selectedString, 'position', e.target.value)}
                        >
                            <option value="between">Between Frets</option>
                            <option value="above">Above Fret</option>
                        </select>
                    </div>

                    <div className={styles.controlGroupRow}>
                        <label>Label Color:</label>
                        <input
                            type="color"
                            value={getCurrentStringBarLabelConfigValue(selectedString, 'color') || props.barLabelConfig?.color || '#000000'}
                            onChange={(e) => handleStringBarLabelConfigChange(selectedString, 'color', e.target.value)}
                        />
                    </div>
                </>
            )}

            {/* Копирование настроек Bar Labels между струнами */}
            <div className={styles.controlGroup}>
                <label>Copy Bar Label Settings:</label>
                <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                    <select
                        value=""
                        onChange={(e) => {
                            if (e.target.value) {
                                const sourceString = props.strings.find(s => s.number === parseInt(e.target.value));
                                if (sourceString?.barLabelConfig) {
                                    const updatedStrings = props.strings.map(string =>
                                        string.number === selectedString
                                            ? { ...string, barLabelConfig: { ...sourceString.barLabelConfig } }
                                            : string
                                    );
                                    updateProps({ strings: updatedStrings });
                                }
                                e.target.value = '';
                            }
                        }}
                        style={{ padding: '3px 8px', fontSize: '12px' }}
                    >
                        <option value="">Copy from string...</option>
                        {props.strings.filter(s => s.number !== selectedString).map(string => (
                            <option key={string.number} value={string.number}>
                                String {string.number}
                            </option>
                        ))}
                    </select>
                    <button
                        onClick={() => {
                            const currentString = props.strings.find(s => s.number === selectedString);
                            if (currentString?.barLabelConfig) {
                                const updatedStrings = props.strings.map(string =>
                                    string.number !== selectedString
                                        ? { ...string, barLabelConfig: { ...currentString.barLabelConfig } }
                                        : string
                                );
                                updateProps({ strings: updatedStrings });
                            }
                        }}
                        style={{ padding: '3px 8px', fontSize: '12px' }}
                        disabled={!getCurrentStringBarLabelConfigValue(selectedString, 'show') && !props.barLabelConfig?.show}
                    >
                        Copy to All Strings
                    </button>
                </div>
            </div>

            <div className={styles.sectionDivider}>
                <h3>Finger Number Configuration</h3>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Finger Number Offset Y:</label>
                <input
                    type="range"
                    min="-50"
                    max="0"
                    value={props.fingerNumberConfig?.offsetY || -25}
                    onChange={(e) => {
                        updateProps({
                            fingerNumberConfig: {
                                ...props.fingerNumberConfig,
                                offsetY: parseInt(e.target.value)
                            }
                        });
                    }}
                />
                <span>{props.fingerNumberConfig?.offsetY || -25}px</span>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Finger Number Font Size:</label>
                <input
                    type="range"
                    min="8"
                    max="20"
                    value={props.fingerNumberConfig?.fontSize || 14}
                    onChange={(e) => {
                        updateProps({
                            fingerNumberConfig: {
                                ...props.fingerNumberConfig,
                                fontSize: parseInt(e.target.value)
                            }
                        });
                    }}
                />
                <span>{props.fingerNumberConfig?.fontSize || 14}px</span>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Finger Number Color:</label>
                <input
                    type="color"
                    value={props.fingerNumberConfig?.color || '#000000'}
                    onChange={(e) => {
                        updateProps({
                            fingerNumberConfig: {
                                ...props.fingerNumberConfig,
                                color: e.target.value
                            }
                        });
                    }}
                />
            </div>

            <div className={styles.sectionDivider}>
                <h3>Advanced String Settings</h3>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Open Note Offset:</label>
                <input
                    type="range"
                    min="-50"
                    max="0"
                    value={props.openNoteOffset || -20}
                    onChange={(e) => handleChange('openNoteOffset', parseInt(e.target.value))}
                />
                <span>{props.openNoteOffset || -20}px</span>
            </div>

            <div className={styles.controlGroupRow}>
                <label>Enable Pressed Highlight:</label>
                <input
                    type="checkbox"
                    checked={props.enablePressedHighlight !== false}
                    onChange={(e) => handleChange('enablePressedHighlight', e.target.checked)}
                />
            </div>
        </div>
    );
};

export default Controls;