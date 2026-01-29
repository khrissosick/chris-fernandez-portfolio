import React from 'react';
import Carousel from './Carousel';
import './PhotographyPage.css';

function PhotographyPage({ setLightboxImage }) {
  const categories = [
    {
      title: 'Event Photography',
      images: [
        'https://www.dropbox.com/scl/fi/83qe70ghgkd2qvyjmx996/Photo-May-23-2025-7-37-40-AM.jpg?rlkey=w1tb93htgs2nzfrh7wv68grz2&st=bozev2gm&dl=1',
        'https://www.dropbox.com/scl/fi/txqm9bxejema9dlsw18sg/Photo-May-23-2025-7-50-22-AM.jpg?rlkey=u8ht8m2qfcn9b7x2xv3yfvnoh&st=lrqw88vr&dl=1',
        'https://www.dropbox.com/scl/fi/3r1g3a2s9r2acfurb4mvm/DSC01137.JPG?rlkey=hr9nic4pgkofej84gt4iz9bqy&st=q11voher&dl=1',
        'https://www.dropbox.com/scl/fi/8yamxqkoc3zp9hfp3gwyl/DSC04148.JPG?rlkey=d0bib59rs0mbnfhdbsiobdwi4&st=i59ri408&dl=1',
        'https://www.dropbox.com/scl/fi/j6k6815ygaz1rlgj7ubrk/DSC04585-1.jpg?rlkey=v1otwbbquq7qr9is1gggrdg3g&st=6fobrpde&dl=1',
        'https://www.dropbox.com/scl/fi/q82k7w4pace27qka0aorr/Photo-May-23-2025-7-34-53-AM.jpg?rlkey=tg2nw30s6yyay7jnxms7en3n2&st=r04fc5ux&dl=1',
        'https://www.dropbox.com/scl/fi/nibw0iqylxly1ccar5z0w/Photo-May-23-2025-7-34-57-AM.jpg?rlkey=vze3bef6oi8uqnvxg0wakjbal&st=t8fkwy42&dl=1',
        'https://www.dropbox.com/scl/fi/nibw0iqylxly1ccar5z0w/Photo-May-23-2025-7-34-57-AM.jpg?rlkey=vze3bef6oi8uqnvxg0wakjbal&st=t8fkwy42&dl=1',
        'https://www.dropbox.com/scl/fi/6g0qushhe4btxjmmyksnm/DSC00559.JPG?rlkey=ww1cjbwl1ffn5wftfzf4qzmif&st=hbu159hr&dl=1',
        'https://www.dropbox.com/scl/fi/3y2r5fb097c3ex8ex7ndx/unsin-gabi.png?rlkey=2qpchqwu9z2xo93b3cmlq915i&st=ele0zq1b&dl=1'
      ]
    },
    {
      title: 'Portraits',
      images: [
        'https://www.dropbox.com/scl/fi/m2dk5qsp2cm0mmp89zz67/1-DSC05003.jpg?rlkey=758i5a5583s3rcextu5akv790&st=wvt3xxhh&dl=1',
        'https://www.dropbox.com/scl/fi/i5qa6tv0tx6rm13ytsydq/23-DSC04934.jpg?rlkey=hvu6pdnurjbvs6zezak1w59yk&st=h0bv2cw5&dl=1',
        'https://www.dropbox.com/scl/fi/00pvc8qj2dml3jvezt8t1/69-DSC04757.jpg?rlkey=dgjdaiwd9wdj4q8213jvnucot&st=6kdc59y0&dl=1',
       'https://www.dropbox.com/scl/fi/801wpbk6osto61wk6qc1z/IMG_4531.jpg?rlkey=m4ei6thtb2mrj619jc373dqzf&st=k1tykkgb&dl=1',
      ]
    },
    {
      title: 'Studio Photography',
      images: [
        'https://www.dropbox.com/scl/fi/86hrb1kdsupjhri4p0ltu/DSC07374.jpg?rlkey=5x4w63epwllkll8gh78lje04s&st=hsem0bfz&dl=1',
        'https://www.dropbox.com/scl/fi/gpthkzwkw20dqxw6kappp/DSC07378.jpg?rlkey=qicip61iexfwb0oqezdpy864x&st=d3tdxqjv&dl=1',
        'https://www.dropbox.com/scl/fi/nx2jnq5rxk1xti4mku7tn/DSC08974.jpg?rlkey=oz9psmfztynh4w1q5lgsgy2eb&st=27xlc8sm&dl=1',
        'https://www.dropbox.com/scl/fi/7h6t1r4n8ztp6p0hkmw7e/DSC07767.jpg?rlkey=zs1lhw8ml6r0vw11ot89soq9k&st=odnc1y41&dl=1',
        'https://www.dropbox.com/scl/fi/zia5zeg6ozcfp2rvklloi/DSC07592.jpg?rlkey=smwss1end4csx62l6wywt8o5e&st=o38e72u3&dl=1',
        'https://www.dropbox.com/scl/fi/ei1ose713zm9apvezkspm/DSC07432.jpg?rlkey=vzx253yh9ackzfl39k92mk1dc&st=i7pwqzku&dl=1',
        'https://www.dropbox.com/scl/fi/ba15odm46h06bas7uglon/DSC03475.jpg?rlkey=rqqft115jsewe1w0j6ayk2y9z&st=fmq9pa00&dl=1',
        'https://www.dropbox.com/scl/fi/hueuqich4d0yk6yvow7c1/DSC03499.jpg?rlkey=liqo92xxnuq29zu5k41s144xe&st=56iea5zg&dl=1',
        'https://www.dropbox.com/scl/fi/qpcn8rbq83rdth9usc3fv/DSC03434.jpg?rlkey=nudazhixu4i9ve3a0v4zqxa8r&st=5kl6l643&dl=1',
        'https://www.dropbox.com/scl/fi/7coyt6bsiaxbd82sznbri/DSC03479.jpg?rlkey=keh69ucu941ngd9i7v18jerz5&st=1eooe8bf&dl=1',
        'https://www.dropbox.com/scl/fi/ukgj7ih4jcywfz6dobecd/DSC03516.jpg?rlkey=xvdcyb22wn5i554fngz3p4ruq&st=cyc8eq9p&dl=1',
        'https://www.dropbox.com/scl/fi/ukgj7ih4jcywfz6dobecd/DSC03516.jpg?rlkey=xvdcyb22wn5i554fngz3p4ruq&st=cyottuf8&dl=1',
        'https://www.dropbox.com/scl/fi/f3ipevbq4dqhxh0lbh1wc/DSC03536.jpg?rlkey=gcgaxyncpaw1zba4d73jichbw&st=7rgzsu5m&dl=1',
        'https://www.dropbox.com/scl/fi/99ptm93gszvo1ja37tdsr/30-DSC02106.jpg?rlkey=lou1z0dl6sfodyp3dsz1c9t1d&st=9c62nclb&dl=1'
      ]
    }
  ];

  return (
    <div className="photography-page">
      <div className="photography-container">
        <h1 className="photography-title font-display fade-in">PHOTOGRAPHY</h1>
        
        {categories.map((category, idx) => (
          <div key={idx} className="photography-category">
            <h2 className="photography-category-title font-display fade-in">
              {category.title.toUpperCase()}
            </h2>
            <Carousel images={category.images} setLightboxImage={setLightboxImage} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default PhotographyPage;
