const images=[
    "PastImg1.png","PastImg9.png","PastImg3.png","PastImg10.png",
    "PastImg2.png", "PastImg11.png", "PastImg4.png", "PastImg12.png",
    "PastImg5.png","PastImg13.png","PastImg6.png","PastImg14.png",
    "PastImg7.png","PastImg15.png","PastImg8.png","PastImg16.png"
]

let i = 0
const sticker = document.querySelector(".sticker")
const stickerImage = sticker.querySelector("img")
let stickerPixels

function hitsSticker(event) {
    const { naturalWidth, naturalHeight } = stickerImage
    if (!stickerImage.complete || !naturalWidth) return false

    const { left, top, width, height } = stickerImage.getBoundingClientRect()
    const x = Math.floor((event.clientX - left) * naturalWidth / width)
    const y = Math.floor((event.clientY - top) * naturalHeight / height)
    if (x < 0 || x >= naturalWidth || y < 0 || y >= naturalHeight) return false

    if (!stickerPixels) {
        const canvas = document.createElement("canvas")
        canvas.width = naturalWidth
        canvas.height = naturalHeight
        const context = canvas.getContext("2d")
        context.drawImage(stickerImage, 0, 0)
        stickerPixels = context.getImageData(0, 0, naturalWidth, naturalHeight).data
    }

    return stickerPixels[(y * naturalWidth + x) * 4 + 3] > 0
}

function placeImage(x, y) {
    const nextSrc = images[i]


      const img = document.createElement("img")
      img.setAttribute("src", nextSrc)
      img.setAttribute("draggable", "false")
      
      img.style.left = x + "px"
      img.style.top = y + "px"
      img.style.transform = "translate(-50%, -50%) scale(0.5) rotate(" + (Math.random() * 20 - 10) + "deg)"
      img.style.zIndex = "1";
      
      document.body.appendChild(img)
      
      i = i + 1
      if (i >= images.length) {
        i = 0
      }
    
  }
  
  document.addEventListener("click", function (event) {
    const control = event.target.closest("a, button, video")
    if (control === sticker) {
      if (event.detail === 0 || hitsSticker(event)) return
      event.preventDefault()
    } else if (control) {
      return
    }
    placeImage(event.pageX, event.pageY)
  })
  
  
  
  
  
  
  
  
  
  
  
  