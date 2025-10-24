#!/bin/bash
# Download images from Google URLs
urls=(
"https://lh3.googleusercontent.com/gps-cs-s/AC9h4no0vdUNQZB0dj6ZBlG2YontSn9Ict2xBXJQGO8jvFpXaD2wPHkyZFwvc8PNgD_HAJZaXPrUcce4TvRDH8McCrmYUEjDeYTTfUscuGEhhLgjNOHAKooZndGjM6fhixVjePnfaHf-EAaUsV4=w408-h306-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSydCFe5pqpLkASPLAMuWf7IYVJxGsDSJTrxprOH-G9IjCF7fayzsw-CQixkswMJFc9sHnrH8N-NvL_XYI9x3jgWmTiYedNOJxFGvyahBL5UdOyQX8knUHQ2cuiOM3wddszWVsuCp6ty0Ts=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyVRv-ANXUO-qr_B7qOXi-G5rfu43-y8Q_5JrUstw2bspBgucwig7x3FYpOQ6DU4ZS0oJkCG2My8gxMcL26_D3NkX0-eW4YcBYtIaIQ1RaSibqG_U1xe6nZR1_X8ZFwGH_EXhCA=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyrRTIEZiiwzxgSESW7qPPqyVAKd0hOjBSgEmJMvztPiD0-uPSVE5myf4tcljeBhBX4SnoSF6vtNyuLCmKPeucBvSKfUv25Sb2m7NDf2zMMrloYvDnLJ8PEMLH5A0YAy8NLw4usXEJmSfI=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzSl5ochHaqq9rqoTYsPxB_3N5-Vhm0cCgtTC1_esmRG0zgI9-Og2OJwenDx7txB_9K1D1JyRifoqnSDDqCfQqHeG9JfhvwWbB3IOPX5T9GKrJGL-qWOu6tRSer_qL1vy4KcbIMm59ry1Cb=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxVxsF5LkO5h4L7cXLKGM2soOfdfMPtFs0_yzMxSaB-_rXsWmfBzBpcHKHolLfyP5LuuAmGSqbcHmXobAI3zz5enhv53F0ZFePz4I4OpI5I6G6xbTd6u6oxW4-dLdGgoacew2WOFQ=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyHmHepf23keuQujYGJLCeijmk0Wuf5uyqfBi6zA-D2DwGk4mNYCSsbdoKl0Hm30yQ8GaT00umr0mQbu3EI7HpAxoi2MQBwxebOvzEEzx2i5cs7WjYp_pgSoiWo5jXQ2jO-8sHKug=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxSdmAl8XhKs1Hf_aG5pDEwl7-rJ8It_iPVHv_eiqYPFSYvcWhC7DVyhjGQzk6BnNtn122Bu33hbK0Yfx1H3ULKrZJyqeFoGZVfrAxKBdCMk6kWSviG7wW2O8i4vZTORsF8Y4qi=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwlfAqY2yLh2H3cdajKJ4_YksOqkdEyL3mY5M-ic0TmJMCJoz_aAwUsn2X5faRwckZ5LqSldR2a815c09bgPDkjUW_dg8DFsKRIoZThpfVQXVA9yrldAm2vZpoffaRBLey3S8mt0g=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwaFDabwr9UTgxyI5d94_Zo70cYQlmckdAC1shme0v88t5dHL5pAorDFkj8fc0Xr4G7cT-epGkmlZRCE4GAwbqj9T5Ljdlp3QGYlxsXJNnXJFLCsFP5Dww4vPp1ZXkf1IBb58Q=w1920-h1080-k-no"
"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzQus2Tc-cYEgxY0tMazExe7b20SWtgWkvTHp4nUD_voGDoRWcBsDBQ4ZdfyZko31k0bevARBtBxzIvOLgoWBek3-iWBH_J0hNnpr4VXotOGhN9vUGGrVm07zLxzfx4H9lyB0CWhg=w1920-h1080-k-no"
)

counter=1
for url in "${urls[@]}"; do
  echo "Downloading image $counter..."
  curl -s "$url" -o "images/downloaded/gallery-$counter.jpg"
  counter=$((counter + 1))
done
echo "Downloaded ${#urls[@]} images"
