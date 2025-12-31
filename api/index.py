from flask import Flask, render_template, request
import random

app = Flask(__name__, template_folder='../templates', static_folder='../static')

# Lista de frases emotivas
FRASES = [
    "Que este 2026 sea el lienzo donde pintes tus mejores momentos.",
    "No te deseo suerte, te deseo éxitos, porque la suerte es azar y el éxito lo construyes tú.",
    "Gracias por ser parte de mi historia este año. ¡Vamos por más!",
    "Salud, dinero, amor y tiempo para disfrutarlo. ¡Feliz Año Nuevo!",
    "Cierra los ojos, piensa en todo lo que te hizo sonreír y olvídate de lo demás."
]

@app.route('/')
def home():
    # Obtenemos el nombre de la URL, si no hay, usamos "Amigo/a"
    nombre = request.args.get('nombre', 'baboso')
    frase = random.choice(FRASES)
    return render_template('index.html', nombre=nombre, frase=frase)

# Necesario para Vercel
if __name__ == '__main__':
    app.run(debug=True)