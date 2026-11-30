// Text of the /privacidad page. Every statement here describes what the site
// actually does in code; update it whenever that changes (e.g. a new tracker,
// a new form, or a new embedded service).

export interface PrivacySection {
  title: { es: string; en: string }
  body: { es: string[]; en: string[] }
}

export const privacyUpdated = { es: '30 de noviembre de 2026', en: 'November 30, 2026' }

export const privacyIntro = {
  es: 'Esta política explica qué datos recoge este sitio web de la Iglesia Bíblica Gracia Cajamarca, para qué los usamos y con quién se comparten.',
  en: 'This policy explains what data this website of Grace Bible Church Cajamarca collects, what we use it for and who it is shared with.',
}

export const privacySections: PrivacySection[] = [
  {
    title: { es: 'Formulario de contacto', en: 'Contact form' },
    body: {
      es: [
        'Cuando nos escribes desde el formulario de contacto, recibimos tu nombre, tu correo electrónico y tu mensaje. Se nos envían por correo electrónico, a través del servicio de correo de Microsoft Azure, para poder responderte.',
        'Usamos estos datos para responder a tu mensaje y, en forma cifrada, para medir nuestros anuncios (ver la sección siguiente).',
      ],
      en: [
        'When you write to us through the contact form, we receive your name, your email address and your message. They are sent to us by email, through Microsoft Azure’s email service, so we can reply to you.',
        'We use this data to reply to your message and, in encrypted form, to measure our ads (see the next section).',
      ],
    },
  },
  {
    title: { es: 'Medición de anuncios (Google Ads)', en: 'Ad measurement (Google Ads)' },
    body: {
      es: [
        'Este sitio usa la etiqueta de Google (Google Ads) en todas sus páginas para saber cuántas personas llegan desde nuestros anuncios y qué acciones realizan, como visitar la página de contacto, pedir indicaciones para llegar o enviar el formulario. Google puede usar cookies para esta medición.',
        'Cuando envías el formulario de contacto, compartimos con Google una versión cifrada (hash SHA-256) de tu correo electrónico para medir el envío y las acciones que realices después en el sitio durante esa visita. El código de este sitio cifra tu correo en tu navegador antes de compartirlo.',
      ],
      en: [
        'This site uses the Google tag (Google Ads) on every page to measure how many people arrive from our ads and which actions they take, such as visiting the contact page, asking for directions or sending the form. Google may use cookies for this measurement.',
        'When you send the contact form, we share an encrypted version (SHA-256 hash) of your email address with Google to measure the submission and the actions you take afterwards on the site during that visit. This site’s code hashes your email in your browser before sharing it.',
      ],
    },
  },
  {
    title: { es: 'Contenido de otros servicios', en: 'Content from other services' },
    body: {
      es: [
        'Las prédicas y el culto en vivo se muestran con reproductores de YouTube, y la ubicación de la iglesia con un mapa de Google Maps. Las tipografías del sitio se descargan de Google Fonts. Estos servicios pueden recoger datos y usar cookies según sus propias políticas de privacidad.',
      ],
      en: [
        'Sermons and the live service are shown with YouTube players, and the church’s location with a Google Maps map. The site’s fonts are downloaded from Google Fonts. These services may collect data and use cookies under their own privacy policies.',
      ],
    },
  },
  {
    title: { es: 'Preferencias guardadas en tu navegador', en: 'Preferences stored in your browser' },
    body: {
      es: [
        'Guardamos en tu propio navegador el idioma y el tema (claro u oscuro) que elegiste, para recordarlos en tu próxima visita. Estos datos no se envían a nadie.',
      ],
      en: [
        'We store the language and theme (light or dark) you chose in your own browser so we can remember them on your next visit. This data is not sent to anyone.',
      ],
    },
  },
  {
    title: { es: 'Ofrendas', en: 'Giving' },
    body: {
      es: [
        'Este sitio no procesa pagos. Las ofrendas por Yape o transferencia bancaria se realizan directamente en esas aplicaciones.',
      ],
      en: [
        'This site does not process payments. Offerings via Yape or bank transfer are made directly in those apps.',
      ],
    },
  },
  {
    title: { es: 'Tus datos y cómo contactarnos', en: 'Your data and how to reach us' },
    body: {
      es: [
        'Puedes pedirnos ver, corregir o eliminar los datos que nos enviaste escribiendo a administracion@ibgcajamarca.org.',
      ],
      en: [
        'You can ask us to see, correct or delete the data you sent us by writing to administracion@ibgcajamarca.org.',
      ],
    },
  },
]
