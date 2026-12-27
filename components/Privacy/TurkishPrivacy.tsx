import React from "react";
import Link from "next/link";

import { needsChoice } from "../AdConsent";
import { Page } from "../Page";
import { googleAdsId } from "../../lib/ads";
import { plausibleDomain } from "../../lib/analytics";
import { chatEnabled } from "../../lib/chat";
import { askAgain } from "../../lib/consent";
import { winner } from "../../lib/experiment";
import {
  newsletterEnabled,
  newsletterUnsubscribeUrl,
} from "../../lib/newsletter";

/** Turkish version of Privacy.tsx. Change both when a rule changes. */
const TurkishPrivacy = () => {
  return (
    <Page title="Gizlilik" path="/privacy">
      <p>
        Bu site, sayfa ziyaretlerini saymak için bir ziyaret sayacı kullanır.
        Sayaç ai-project-manager.ongun-demirag.workers.dev adresinden yüklenir
        ve çerez kullanmaz.
      </p>
      {plausibleDomain && (
        <p>
          Bu site ayrıca plausible.io adresinden yüklenen Plausible Analytics
          kullanır. Sayfa ziyaretlerini, Discord davetimize ve OpenSea
          bağlantılarına tıklamaları, bülten kayıtlarını ve ana düğmelerin ilk
          kullanımını sayar. Çerez kullanmaz.
        </p>
      )}
      {plausibleDomain && !winner && (
        <p>
          Ana sayfanın üstündeki düğmelerin iki sürümünü karşılaştırıyoruz.
          Hangisini göreceğinizi şans belirler ve her sürümün ne sıklıkla
          Discord&apos;umuza götürdüğünü sayarız. Bu konudaki sorumuzu
          reddettiyseniz katılmazsınız. Gördüğünüz sürüm yalnızca izin
          verirseniz kendi tarayıcınıza kaydedilir.
        </p>
      )}
      {googleAdsId && (
        <p>
          İzin verirseniz bu site Google Ads yükler. Google Ads çerez kullanır
          ve hangi reklamların Discord davetimize tıklama getirdiğini bize
          bildirir. Siz izin vermeden Google Ads&apos;ten hiçbir şey yüklenmez.
        </p>
      )}
      {newsletterEnabled && (
        <p>
          Haberlerimize kaydolursanız e-posta adresiniz ve sizi buraya getiren
          kampanya, yalnızca bu haberleri göndermek için e-posta hizmetimize
          iletilir. Neyi kabul ettiğinizi gösterebilmemiz için onayladığınız
          metin, bulunduğunuz sayfa ve dili de iletilir. İstediğiniz zaman{" "}
          <a
            href={newsletterUnsubscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            abonelikten çıkabilirsiniz
          </a>
          .
        </p>
      )}
      {chatEnabled && (
        <p>
          Canlı sohbet, client.crisp.chat adresinden yüklenen bir Crisp
          hizmetidir. Siz sohbeti açmadan hiçbir parçası yüklenmez. Açtıktan
          sonra Crisp, konuşmanıza daha sonra devam edebilmeniz için bir çerez
          kaydeder; mesajlarınızı, IP adresinizi ve bulunduğunuz sayfayı alır.
          Cüzdanınızın kurtarma ifadesini sohbete asla yazmayın.
        </p>
      )}
      <p>
        Açık ve koyu tema arasında geçiş yaparsanız, sitenin hatırlayabilmesi
        için seçiminiz kendi tarayıcınıza kaydedilir. Rehberlerde çıkabilen
        Discord daveti için de aynısı geçerlidir: Yeniden çıkmaması için
        tarayıcınız onu gördüğünüzü hatırlar.
      </p>
      <p>
        Örneğin bir reklamdan veya paylaşımdan, kampanya etiketi içeren bir
        bağlantıyla gelirseniz bu etiketler sayfa açık olduğu sürece tutulur.
        Ana düğmelerden birini kullanmış olmanız da öyle. Bunlar bize hangi
        kampanyanın kayıt getirdiğini gösterir; adınızı veya adresinizi içermez.
        Yalnızca izin verirseniz kendi tarayıcınıza kaydedilir.
      </p>
      <p>
        Bir kartımızdaki, broşürümüzdeki veya çıkartmamızdaki kodu okutursanız o
        türden bir kodun kullanıldığını not ederiz; adınızı veya adresinizi not
        etmeyiz.
      </p>
      {needsChoice && (
        <p>
          <button type="button" onClick={askAgain}>
            Çerez tercihimi değiştir
          </button>
        </p>
      )}
      <p>
        Bir sayfa, güvenlik kurallarımızda yer almayan bir şeyi yüklemeye
        çalışırsa tarayıcınız bu siteye kısa bir teknik rapor gönderebilir.
      </p>
      <p>
        OpenSea, Discord ve X gibi başkalarının hizmetlerine bağlantı veriyoruz.
        Oraya geçtiğinizde onların kendi gizlilik kuralları geçerlidir.
      </p>
      <p>
        Verilerinizle ilgili sorunuz mu var? Bize nasıl ulaşacağınız{" "}
        <Link href="/tr/contact">iletişim sayfasında</Link>. Bu siteyi kullanma
        kuralları <Link href="/tr/terms">kullanım koşullarında</Link>, ePassport
        hakkındaki ilk soruların yanıtları{" "}
        <Link href="/tr/help">yardım sayfasında</Link>.
      </p>
    </Page>
  );
};

export default TurkishPrivacy;
