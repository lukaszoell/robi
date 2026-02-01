basic.showNumber(0)
voiceRecognition.init()
basic.showNumber(1)
voiceRecognition.setVolume(4)
basic.showNumber(2)
voiceRecognition.setMuteMode(voiceRecognition.MUTE.OFF)
basic.showNumber(3)
voiceRecognition.setWakeTime(20)
basic.showNumber(4)
serial.writeString("" + (voiceRecognition.getWakeTime()))
basic.showNumber(5)
voiceRecognition.playByCMDID(voiceRecognition.checkWord1(voiceRecognition.WakeupWords.W2))
basic.showNumber(6)
serial.writeString("==============")
basic.showNumber(7)
basic.forever(function () {
    voiceRecognition.getCMDID()
    if (voiceRecognition.checkCMDID()) {
        if (voiceRecognition.readCMDID() == voiceRecognition.checkWord3(voiceRecognition.FixedCommandWords.W22)) {
            basic.showLeds(`
                . . # . .
                . # # # .
                # . # . #
                . . # . .
                . . # . .
                `)
        }
    }
})
