const structureImage = '/제품%20이미지및%20영상/OSSIUM_모레이구조_투명.png'

const specs = [
  ['수납', '카드 최대 3장'],
  ['부착 방식', <><span translate="no">MagSafe</span> 자석 결합</>],
  ['제작 방식', '레이어드 3D 프린팅'],
]

function App() {
  return (
    <div className="product-page">
      <a className="skip-link" href="#content">본문으로 건너뛰기</a>
      <main id="content">
        <section className="hero" aria-labelledby="product-title">
          <div className="hero-copy">
            <span className="wordmark" translate="no">OSSIUM</span>
            <h1 id="product-title">곰치 맥세이프<br />카드 케이스</h1>
            <p>곰치 턱의 곡선을 아이폰 뒷면에 붙이는 카드 케이스로 옮겼습니다.</p>
            <a className="spec-link" href="#buy">구매 전 확인하기</a>
          </div>
          <figure className="hero-visual">
            <img src="/colour-ice.png" alt="아이폰 뒷면에 장착한 아이스 블루 곰치 카드 케이스" width="3840" height="3840" fetchPriority="high" />
            <figcaption>아이스 블루 · 장착 모습</figcaption>
          </figure>
        </section>

        <section className="story section-pad" aria-labelledby="story-title">
          <h2 id="story-title">곰치의 턱을 닮은 곡선</h2>
          <p>서로 다른 곡률의 위아래 턱과 그 사이의 빈 공간을 카드 수납부에 담았습니다.</p>
        </section>

        <section className="structure section-pad" aria-labelledby="structure-title">
          <h2 id="structure-title">케이스 안쪽 구조</h2>
          <figure className="structure-visual">
            <img src={structureImage} alt="곰치 형태의 외곽 프레임과 맥세이프 결합부를 분리한 구조 렌더" width="1672" height="941" loading="lazy" decoding="async" />
            <figcaption>프레임과 결합부를 분리한 모습</figcaption>
          </figure>
          <dl className="specs">
            {specs.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <figure className="closeup">
          <img src="/colour-teal.png" alt="카드가 들어간 딥 틸 곰치 카드 케이스" width="3840" height="3840" loading="lazy" decoding="async" />
          <figcaption>딥 틸 · 카드 수납 모습</figcaption>
        </figure>

        <section className="materials section-pad" aria-labelledby="material-title">
          <h2 id="material-title">3D 프린트가 남긴 표면의 결</h2>
          <p>한 겹씩 쌓아 출력한 뒤 표면을 다듬습니다. 출력 과정에서 생긴 미세한 층이 표면에 남을 수 있습니다.</p>
        </section>

        <section id="buy" className="purchase section-pad" aria-labelledby="purchase-title">
          <h2 id="purchase-title">구매 전 확인</h2>
          <dl className="specs">
            <div><dt>호환</dt><dd>맥세이프를 지원하는 아이폰 케이스</dd></div>
            <div><dt>구매 옵션</dt><dd>사용 중인 기기와 선택 가능한 색상은 스토어 상품 옵션에서 확인해 주세요.</dd></div>
          </dl>
        </section>
      </main>
      <footer className="page-footer section-pad"><span className="wordmark" translate="no">OSSIUM</span></footer>
    </div>
  )
}

export default App
