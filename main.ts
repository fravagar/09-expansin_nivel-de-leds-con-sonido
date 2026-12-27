let color = 0
let brillo = 0
let cantidad = 0
let sonido = 0
let pixels = neopixel.create(DigitalPin.P0, 8, NeoPixelMode.RGB)
pixels.setBrightness(40)
pixels.clear()
pixels.show()
basic.forever(function () {
    sonido = input.soundLevel()
    cantidad = Math.map(sonido, 0, 255, 0, 8)
    cantidad = Math.constrain(cantidad, 0, 8)
    brillo = Math.map(sonido, 0, 255, 20, 255)
    brillo = Math.constrain(brillo, 20, 255)
    pixels.setBrightness(brillo)
    pixels.clear()
    for (let i = 0; i <= cantidad - 1; i++) {
        color = Math.map(sonido, 0, 255, 100, 0)
        pixels.setPixelColor(i, neopixel.hsl(color, 100, 50))
    }
    pixels.show()
    basic.pause(50)
})
