import React from 'react';
import StringComponent from '../String/String';
import styles from './FretBoard.module.css';

const FretBoard = ({
                       strings = [
                           { number: 1, openNote: 'E', stringColor: '#000000', stringThickness: 2 },
                           { number: 2, openNote: 'B', stringColor: '#000000', stringThickness: 2 },
                           { number: 3, openNote: 'G', stringColor: '#000000', stringThickness: 2 },
                           { number: 4, openNote: 'D', stringColor: '#000000', stringThickness: 2 },
                           { number: 5, openNote: 'A', stringColor: '#000000', stringThickness: 2 },
                           { number: 6, openNote: 'E', stringColor: '#000000', stringThickness: 2 }
                       ],
                       tonic = 'C',
                       size = 800,
                       fretsCount = 12,
                       fretColor = '#cccccc',
                       fretThickness = 1,
                       spacingType = 'fixed',
                       fixedSpacing = 30,
                       scaleLength = 648,
                       pressed = {},
                       onFretPressChange,
                       noteConfigs = {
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
                       barLabelConfig = {
                           show: false,
                           fretsToShow: '3,5,7,9,12,15,17,19,21,24',
                           fontSize: 12,
                           numberFormat: 'arabic',
                           distanceFromString: 20,
                           position: 'between',
                           color: '#000000'
                       },
                       stringLabelConfig = {
                           show: true,
                           size: 20,
                           offsetX: -30,
                           shape: 'circle',
                           bgColor: '#000000',
                           contentColor: '#ffffff'
                       }
                   }) => {
                    const handleFretClick = (stringNumber, fret) => {
                        if (onFretPressChange) {
                          onFretPressChange(stringNumber, fret);
                        }
                    };

    return (
        <div className={styles.fretBoard}>
            {strings.map((string) => (
                <StringComponent
                    key={string.number}
                    size={size}
                    stringNumber={string.number}
                    openNote={string.openNote}
                    fretsCount={fretsCount}
                    tonic={tonic}
                    stringColor={string.stringColor}
                    stringThickness={string.stringThickness}
                    fretColor={fretColor}
                    fretThickness={fretThickness}
                    spacingType={spacingType}
                    fixedSpacing={fixedSpacing}
                    scaleLength={scaleLength}
                    pressed={pressed[string.number] || []}
                    openNoteOffset={-20}
                    startOffset={string.startOffset || 0}
                    noteConfigs={noteConfigs}
                    barLabelConfig={barLabelConfig}
                    stringBarLabelConfig={string.barLabelConfig || {}}
                    stringLabelConfig={stringLabelConfig}
                    fingerNumberConfig={{
                        offsetY: -25,
                        fontSize: 14,
                        color: '#000000'
                    }}
                    enablePressedHighlight={true}
                    onFretClick={(fret) => handleFretClick(string.number, fret)}
                />
            ))}
        </div>
    );
};

export default FretBoard;