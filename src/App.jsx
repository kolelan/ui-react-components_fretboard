import React, { useState } from 'react';
import FretBoard from './components/FretBoard/FretBoard';
import Controls from './components/Controls/Controls';
import styles from './App.module.css';

function App() {
    const [fretBoardProps, setFretBoardProps] = useState({
        strings: [
            { number: 1, openNote: 'E', stringColor: '#000000', stringThickness: 2, startOffset: 0 },
            { number: 2, openNote: 'B', stringColor: '#000000', stringThickness: 2, startOffset: 0 },
            { number: 3, openNote: 'G', stringColor: '#000000', stringThickness: 2, startOffset: 0 },
            { number: 4, openNote: 'D', stringColor: '#000000', stringThickness: 2, startOffset: 0 },
            { number: 5, openNote: 'A', stringColor: '#000000', stringThickness: 2, startOffset: 0 },
            { number: 6, openNote: 'E', stringColor: '#000000', stringThickness: 2, startOffset: 0 }
        ],
        tonic: 'C',
        size: 1000,
        fretsCount: 12,
        fretColor: '#cccccc',
        fretThickness: 1,
        spacingType: 'scale',
        fixedSpacing: 30,
        scaleLength: 648,
        pressed: {
          1: [],
          2: [],
          3: [],
          4: [],
          5: [],
          6: []
        },
        noteConfigs: {
            default: {
                showNote: true,
                showInterval: false,
                centerInFret: false,
                size: 30,
                shape: 'circle',
                bgColor: '#ffffff',
                contentColor: '#000000',
                borderColor: '#000000',
                borderSize: 1
            },
            pressed: {
                bgColor: '#ff0000',
                contentColor: '#ffffff'
            },
            '1': { bgColor: '#ff9999' },
            'b2': { bgColor: '#ffcc99' },
            '2': { bgColor: '#ffff99' },
            'b3': { bgColor: '#ccff99' },
            '3': { bgColor: '#99ff99' },
            '4': { bgColor: '#99ffcc' },
            'b5': { bgColor: '#99ffff' },
            '5': { bgColor: '#99ccff' },
            'b6': { bgColor: '#9999ff' },
            '6': { bgColor: '#cc99ff' },
            'b7': { bgColor: '#ff99ff' },
            '7': { bgColor: '#ff99cc' }
        },
        barLabelConfig: {
            show: false,
            fretsToShow: '3,5,7,9,12,15,17,19,21,24',
            fontSize: 12,
            numberFormat: 'arabic',
            distanceFromString: 50,
            position: 'between',
            color: '#000000'
        },
        stringLabelConfig: {
            show: true,
            size: 20,
            offsetX: -70,
            shape: 'circle',
            bgColor: '#000000',
            contentColor: '#ffffff'
        },
        fingerNumberConfig: {
            offsetY: -25,
            fontSize: 14,
            color: '#000000'
        },
        enablePressedHighlight: true
    });

    const updateFretBoardProps = (newProps) => {
        setFretBoardProps({ ...fretBoardProps, ...newProps });
    };

    const handleFretPressChange = (stringNumber, fret) => {
        setFretBoardProps(prev => ({
          ...prev,
          pressed: {
            ...prev.pressed,
            [stringNumber]: [{ fret, funger: 1 }]
          }
        }));
    };

    return (
        <div className={styles.app}>
            <header className={styles.header}>
                <h1>FretBoard Component Tester</h1>
            </header>
            <div className={styles.content}>
                <div className={styles.leftPanel}>
                    <FretBoard
                        {...fretBoardProps}
                        onFretPressChange={handleFretPressChange}
                    />
                </div>
                <div className={styles.rightPanel}>
                    <Controls
                        props={fretBoardProps}
                        updateProps={updateFretBoardProps}
                    />
                </div>
            </div>
        </div>
    );
}

export default App;