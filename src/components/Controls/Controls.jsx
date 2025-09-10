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

    return (
        <div className={styles.controls}>
            <h2>FretBoard Controls</h2>

            <div className={styles.sectionDivider}>
                <h3>Global Settings</h3>
            </div>

            <div className={styles.controlGroup}>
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

            <div className={styles.controlGroup}>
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

            <div className={styles.controlGroup}>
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

            <div className={styles.controlGroup}>
                <label>Fret Color:</label>
                <input
                    type="color"
                    value={props.fretColor}
                    onChange={(e) => handleChange('fretColor', e.target.value)}
                />
            </div>

            <div className={styles.controlGroup}>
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

            <div className={styles.controlGroup}>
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
                <div className={styles.controlGroup}>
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

            <div className={styles.controlGroup}>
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

            <div className={styles.controlGroup}>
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

            <div className={styles.controlGroup}>
                <label>String Color:</label>
                <input
                    type="color"
                    value={getCurrentStringValue(selectedString, 'stringColor')}
                    onChange={(e) => handleStringChange(selectedString, 'stringColor', e.target.value)}
                />
            </div>

            <div className={styles.controlGroup}>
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

            <div className={styles.controlGroup}>
                <label>Pressed Fret:</label>
                <input
                    type="range"
                    min="0"
                    max={props.fretsCount}
                    value={props.pressedFrets?.[selectedString] || 0}
                    onChange={(e) => {
                        const newPressedFrets = {
                            ...props.pressedFrets,
                            [selectedString]: parseInt(e.target.value)
                        };
                        updateProps({ pressedFrets: newPressedFrets });
                    }}
                />
                <span>{props.pressedFrets?.[selectedString] || 0}</span>
            </div>

            <div className={styles.sectionDivider}>
                <h3>String Label Configuration</h3>
            </div>

            <div className={styles.controlGroup}>
                <label>Show String Label:</label>
                <input
                    type="checkbox"
                    checked={props.stringLabelConfig?.show || false}
                    onChange={(e) => handleStringLabelConfigChange('show', e.target.checked)}
                />
            </div>

            {props.stringLabelConfig?.show && (
                <>
                    <div className={styles.controlGroup}>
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

                    <div className={styles.controlGroup}>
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

                    <div className={styles.controlGroup}>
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

                    <div className={styles.controlGroup}>
                        <label>Background Color:</label>
                        <input
                            type="color"
                            value={props.stringLabelConfig.bgColor || '#000000'}
                            onChange={(e) => handleStringLabelConfigChange('bgColor', e.target.value)}
                        />
                    </div>

                    <div className={styles.controlGroup}>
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

            <div className={styles.controlGroup}>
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

            <div className={styles.controlGroup}>
                <label>Show Note:</label>
                <input
                    type="checkbox"
                    checked={getCurrentConfigValue('showNote')}
                    onChange={(e) => handleNoteConfigChange('showNote', e.target.checked)}
                />
            </div>

            <div className={styles.controlGroup}>
                <label>Center Note in Fret:</label>
                <input
                    type="checkbox"
                    checked={getCurrentConfigValue('centerInFret')}
                    onChange={(e) => handleNoteConfigChange('centerInFret', e.target.checked)}
                />
            </div>

            <div className={styles.controlGroup}>
                <label>Show Intervals Instead of Notes:</label>
                <input
                    type="checkbox"
                    checked={getCurrentConfigValue('showInterval')}
                    onChange={(e) => handleNoteConfigChange('showInterval', e.target.checked)}
                />
            </div>

            <div className={styles.controlGroup}>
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

            <div className={styles.controlGroup}>
                <label>Note Shape:</label>
                <select
                    value={getCurrentConfigValue('shape') || 'circle'}
                    onChange={(e) => handleNoteConfigChange('shape', e.target.value)}
                >
                    <option value="circle">Circle</option>
                    <option value="square">Square</option>
                    <option value="triangle-down">Triangle Down</option>
                    <option value="triangle-up">Triangle Up</option>
                    <option value="diamond">Diamond</option>
                </select>
            </div>

            <div className={styles.controlGroup}>
                <label>Background Color:</label>
                <input
                    type="color"
                    value={getCurrentConfigValue('bgColor') || '#ffffff'}
                    onChange={(e) => handleNoteConfigChange('bgColor', e.target.value)}
                />
            </div>

            <div className={styles.controlGroup}>
                <label>Content Color:</label>
                <input
                    type="color"
                    value={getCurrentConfigValue('contentColor') || '#000000'}
                    onChange={(e) => handleNoteConfigChange('contentColor', e.target.value)}
                />
            </div>

            <div className={styles.controlGroup}>
                <label>Border Color:</label>
                <input
                    type="color"
                    value={getCurrentConfigValue('borderColor') || '#000000'}
                    onChange={(e) => handleNoteConfigChange('borderColor', e.target.value)}
                />
            </div>

            <div className={styles.controlGroup}>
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

            <div className={styles.sectionDivider}>
                <h3>Bar Labels Configuration</h3>
            </div>

            <div className={styles.controlGroup}>
                <label>Show Bar Labels:</label>
                <input
                    type="checkbox"
                    checked={props.barLabelConfig?.show || false}
                    onChange={(e) => handleBarLabelConfigChange('show', e.target.checked)}
                />
            </div>

            {props.barLabelConfig?.show && (
                <>
                    <div className={styles.controlGroup}>
                        <label>Frets to Show:</label>
                        <input
                            type="text"
                            placeholder="e.g., 3,5,7,9,12,15,17,19,21,24"
                            value={props.barLabelConfig.fretsToShow || ''}
                            onChange={(e) => handleBarLabelConfigChange('fretsToShow', e.target.value)}
                        />
                        <small>Comma-separated fret numbers</small>
                    </div>

                    <div className={styles.controlGroup}>
                        <label>Label Size:</label>
                        <input
                            type="range"
                            min="8"
                            max="24"
                            value={props.barLabelConfig.fontSize || 12}
                            onChange={(e) => handleBarLabelConfigChange('fontSize', parseInt(e.target.value))}
                        />
                        <span>{props.barLabelConfig.fontSize || 12}px</span>
                    </div>

                    <div className={styles.controlGroup}>
                        <label>Number Format:</label>
                        <select
                            value={props.barLabelConfig.numberFormat || 'arabic'}
                            onChange={(e) => handleBarLabelConfigChange('numberFormat', e.target.value)}
                        >
                            <option value="arabic">Arabic (1,2,3...)</option>
                            <option value="roman">Roman (I,II,III...)</option>
                        </select>
                    </div>

                    <div className={styles.controlGroup}>
                        <label>Distance from String:</label>
                        <input
                            type="range"
                            min="0"
                            max="50"
                            value={props.barLabelConfig.distanceFromString || 20}
                            onChange={(e) => handleBarLabelConfigChange('distanceFromString', parseInt(e.target.value))}
                        />
                        <span>{props.barLabelConfig.distanceFromString || 20}px</span>
                    </div>

                    <div className={styles.controlGroup}>
                        <label>Position:</label>
                        <select
                            value={props.barLabelConfig.position || 'between'}
                            onChange={(e) => handleBarLabelConfigChange('position', e.target.value)}
                        >
                            <option value="between">Between Frets</option>
                            <option value="above">Above Fret</option>
                        </select>
                    </div>

                    <div className={styles.controlGroup}>
                        <label>Label Color:</label>
                        <input
                            type="color"
                            value={props.barLabelConfig.color || '#000000'}
                            onChange={(e) => handleBarLabelConfigChange('color', e.target.value)}
                        />
                    </div>
                </>
            )}
        </div>
    );
};

export default Controls;