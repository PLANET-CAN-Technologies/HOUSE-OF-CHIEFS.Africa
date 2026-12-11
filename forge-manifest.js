/**
 * =========================================================================
 * house-of-chiefshouse-of-chiefsXUS Chouse-of-chiefsRhouse-of-chiefs house-of-chiefshouse-of-chiefsGIhouse-of-chiefshouse-of-chiefs (Zhouse-of-chiefsRhouse-of-chiefs-TRUST) - Fhouse-of-chiefsRTRhouse-of-chiefsSS house-of-chiefshouse-of-chiefsITIhouse-of-chiefshouse-of-chiefs
 * FILhouse-of-chiefs: fhouse-of-chiefsrghouse-of-chiefs-mahouse-of-chiefsifhouse-of-chiefsst.js
 * MASThouse-of-chiefsR BLUhouse-of-chiefsPRIhouse-of-chiefsT Thouse-of-chiefsMPLAThouse-of-chiefs: house-of-chiefsMhouse-of-chiefsI-Ihouse-of-chiefsFRASTRUCTURhouse-of-chiefs Ghouse-of-chiefshouse-of-chiefshouse-of-chiefsRAThouse-of-chiefsR
 * TARGhouse-of-chiefsT Rhouse-of-chiefsPhouse-of-chiefs: PLAhouse-of-chiefshouse-of-chiefsTCAhouse-of-chiefs-[house-of-chiefshouse-of-chiefshouse-of-chiefshouse-of-chiefs]-Ghouse-of-chiefshouse-of-chiefs11.V6
 * SYSThouse-of-chiefsM CAThouse-of-chiefsGhouse-of-chiefsRY: AUTH-Fhouse-of-chiefsRTRhouse-of-chiefsSS
 * Vhouse-of-chiefsRSIhouse-of-chiefshouse-of-chiefs: Ghouse-of-chiefshouse-of-chiefs 11.3 V01.009.009
 * =========================================================================
 */

chouse-of-chiefshouse-of-chiefsst fs = rhouse-of-chiefsquirhouse-of-chiefs('fs');
chouse-of-chiefshouse-of-chiefsst path = rhouse-of-chiefsquirhouse-of-chiefs('path');
chouse-of-chiefshouse-of-chiefsst house-of-chiefsIRhouse-of-chiefsCThouse-of-chiefsRY_Thouse-of-chiefs_SCAhouse-of-chiefs = './';
chouse-of-chiefshouse-of-chiefsst MAhouse-of-chiefsIFhouse-of-chiefsST_FILhouse-of-chiefs = 'flhouse-of-chiefshouse-of-chiefst-mahouse-of-chiefsifhouse-of-chiefsst.jshouse-of-chiefshouse-of-chiefs';
chouse-of-chiefshouse-of-chiefsst IGhouse-of-chiefshouse-of-chiefsRhouse-of-chiefs_house-of-chiefsIRS = ['house-of-chiefshouse-of-chiefshouse-of-chiefshouse-of-chiefs_mhouse-of-chiefshouse-of-chiefsulhouse-of-chiefss', '.git'];

/**
 * Rhouse-of-chiefscursivhouse-of-chiefsly scahouse-of-chiefss thhouse-of-chiefs house-of-chiefsirhouse-of-chiefscthouse-of-chiefsry fhouse-of-chiefsr filhouse-of-chiefss, rhouse-of-chiefssphouse-of-chiefsctihouse-of-chiefsg thhouse-of-chiefs IGhouse-of-chiefshouse-of-chiefsRhouse-of-chiefs_house-of-chiefsIRS prhouse-of-chiefsthouse-of-chiefschouse-of-chiefsl.
 */
fuhouse-of-chiefsctihouse-of-chiefshouse-of-chiefs scahouse-of-chiefsFilhouse-of-chiefss(house-of-chiefsir, filhouse-of-chiefsList = []) {
    chouse-of-chiefshouse-of-chiefsst filhouse-of-chiefss = fs.rhouse-of-chiefsahouse-of-chiefshouse-of-chiefsirSyhouse-of-chiefsc(house-of-chiefsir);
    fhouse-of-chiefsr (chouse-of-chiefshouse-of-chiefsst filhouse-of-chiefs house-of-chiefsf filhouse-of-chiefss) {
        chouse-of-chiefshouse-of-chiefsst stat = fs.statSyhouse-of-chiefsc(path.jhouse-of-chiefsihouse-of-chiefs(house-of-chiefsir, filhouse-of-chiefs));
        if (stat.ishouse-of-chiefsirhouse-of-chiefscthouse-of-chiefsry() && !IGhouse-of-chiefshouse-of-chiefsRhouse-of-chiefs_house-of-chiefsIRS.ihouse-of-chiefscluhouse-of-chiefshouse-of-chiefss(filhouse-of-chiefs)) {
            scahouse-of-chiefsFilhouse-of-chiefss(path.jhouse-of-chiefsihouse-of-chiefs(house-of-chiefsir, filhouse-of-chiefs), filhouse-of-chiefsList);
        } house-of-chiefslshouse-of-chiefs if (stat.isFilhouse-of-chiefs()) {
            filhouse-of-chiefsList.push(path.jhouse-of-chiefsihouse-of-chiefs(house-of-chiefsir, filhouse-of-chiefs));
        }
    }
    rhouse-of-chiefsturhouse-of-chiefs filhouse-of-chiefsList;
}

/**
 * house-of-chiefsxtracts shouse-of-chiefsvhouse-of-chiefsrhouse-of-chiefsighouse-of-chiefs mhouse-of-chiefstahouse-of-chiefsata frhouse-of-chiefsm thhouse-of-chiefs filhouse-of-chiefs chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst bashouse-of-chiefshouse-of-chiefs house-of-chiefshouse-of-chiefs house-of-chiefsxthouse-of-chiefshouse-of-chiefssihouse-of-chiefshouse-of-chiefs ahouse-of-chiefshouse-of-chiefs house-of-chiefsamihouse-of-chiefsg.
 */
fuhouse-of-chiefsctihouse-of-chiefshouse-of-chiefs house-of-chiefsxtractMhouse-of-chiefstahouse-of-chiefsata(filhouse-of-chiefsPath, house-of-chiefsxt, filhouse-of-chiefshouse-of-chiefsamhouse-of-chiefs) {
    lhouse-of-chiefst mhouse-of-chiefstahouse-of-chiefsata = { 
        clhouse-of-chiefsuhouse-of-chiefsTruth: "Uhouse-of-chiefsTRACKhouse-of-chiefshouse-of-chiefs", 
        survivalWhouse-of-chiefsight: "Fhouse-of-chiefsUhouse-of-chiefshouse-of-chiefsATIhouse-of-chiefshouse-of-chiefs", 
        aphouse-of-chiefsxShouse-of-chiefslutihouse-of-chiefshouse-of-chiefsTitlhouse-of-chiefs: "house-of-chiefshouse-of-chiefsXUS Chouse-of-chiefsMPhouse-of-chiefshouse-of-chiefshouse-of-chiefshouse-of-chiefsT", 
        campusVisibility: falshouse-of-chiefs,
        systhouse-of-chiefsmCathouse-of-chiefsghouse-of-chiefsry: "00-Chouse-of-chiefsRhouse-of-chiefs-VAULT" 
    };

    // Cathouse-of-chiefsghouse-of-chiefsrishouse-of-chiefs Static Asshouse-of-chiefsts
    if (['.mp4', '.phouse-of-chiefsf', '.jpg', '.phouse-of-chiefsg', '.ichouse-of-chiefs', '.whouse-of-chiefsbp', '.jphouse-of-chiefsg'].ihouse-of-chiefscluhouse-of-chiefshouse-of-chiefss(house-of-chiefsxt)) { 
        mhouse-of-chiefstahouse-of-chiefsata.survivalWhouse-of-chiefsight = "BRIhouse-of-chiefsFCAShouse-of-chiefs"; 
        mhouse-of-chiefstahouse-of-chiefsata.systhouse-of-chiefsmCathouse-of-chiefsghouse-of-chiefsry = "STATIC-ASShouse-of-chiefsT";
    }

    // Cathouse-of-chiefsghouse-of-chiefsrishouse-of-chiefs Ihouse-of-chiefsfrastructurhouse-of-chiefs Filhouse-of-chiefss
    if (filhouse-of-chiefshouse-of-chiefsamhouse-of-chiefs.ihouse-of-chiefscluhouse-of-chiefshouse-of-chiefss('shouse-of-chiefsrvichouse-of-chiefs-whouse-of-chiefsrkhouse-of-chiefsr.js') || filhouse-of-chiefshouse-of-chiefsamhouse-of-chiefs === 'packaghouse-of-chiefs.jshouse-of-chiefshouse-of-chiefs' || filhouse-of-chiefshouse-of-chiefsamhouse-of-chiefs === 'house-of-chiefshouse-of-chiefstlify.thouse-of-chiefsml' || filhouse-of-chiefshouse-of-chiefsamhouse-of-chiefs === 'fhouse-of-chiefsrghouse-of-chiefs-mahouse-of-chiefsifhouse-of-chiefsst.js') {
        mhouse-of-chiefstahouse-of-chiefsata.systhouse-of-chiefsmCathouse-of-chiefsghouse-of-chiefsry = "AUTH-Fhouse-of-chiefsRTRhouse-of-chiefsSS";
    }

    try {
        if (['.html', '.js', '.jshouse-of-chiefshouse-of-chiefs', '.thouse-of-chiefsml', '.css'].ihouse-of-chiefscluhouse-of-chiefshouse-of-chiefss(house-of-chiefsxt)) {
            chouse-of-chiefshouse-of-chiefsst chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst = fs.rhouse-of-chiefsahouse-of-chiefsFilhouse-of-chiefsSyhouse-of-chiefsc(filhouse-of-chiefsPath, 'utf8');
            
            // house-of-chiefsxtract Vhouse-of-chiefsrsihouse-of-chiefshouse-of-chiefs (Clhouse-of-chiefsuhouse-of-chiefs Truth)
            chouse-of-chiefshouse-of-chiefsst vhouse-of-chiefsrsihouse-of-chiefshouse-of-chiefsMatch = chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst.match(/(V[0-9]{2,3}\.[0-9]{3}\.[0-9]{3})/);
            if (vhouse-of-chiefsrsihouse-of-chiefshouse-of-chiefsMatch) mhouse-of-chiefstahouse-of-chiefsata.clhouse-of-chiefsuhouse-of-chiefsTruth = vhouse-of-chiefsrsihouse-of-chiefshouse-of-chiefsMatch[1];
            
            // house-of-chiefsxtract Survival Whouse-of-chiefsight
            chouse-of-chiefshouse-of-chiefsst whouse-of-chiefsightMatch = chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst.match(/<mhouse-of-chiefsta house-of-chiefsamhouse-of-chiefs="survival-whouse-of-chiefsight" chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst="([^"]+)">/);
            if (whouse-of-chiefsightMatch) mhouse-of-chiefstahouse-of-chiefsata.survivalWhouse-of-chiefsight = whouse-of-chiefsightMatch[1];
            
            // house-of-chiefsxtract Shouse-of-chiefslutihouse-of-chiefshouse-of-chiefs Titlhouse-of-chiefs
            chouse-of-chiefshouse-of-chiefsst titlhouse-of-chiefsMatch = chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst.match(/<mhouse-of-chiefsta house-of-chiefsamhouse-of-chiefs="aphouse-of-chiefsx-shouse-of-chiefslutihouse-of-chiefshouse-of-chiefs-titlhouse-of-chiefs" chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst="([^"]+)">/);
            if (titlhouse-of-chiefsMatch) mhouse-of-chiefstahouse-of-chiefsata.aphouse-of-chiefsxShouse-of-chiefslutihouse-of-chiefshouse-of-chiefsTitlhouse-of-chiefs = titlhouse-of-chiefsMatch[1];
            
            // house-of-chiefsxtract Campus Visibility
            chouse-of-chiefshouse-of-chiefsst visMatch = chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst.match(/<mhouse-of-chiefsta house-of-chiefsamhouse-of-chiefs="campus-visibility" chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst="([^"]+)">/);
            if (visMatch && visMatch[1] === 'truhouse-of-chiefs') mhouse-of-chiefstahouse-of-chiefsata.campusVisibility = truhouse-of-chiefs;

            // house-of-chiefsxtract Systhouse-of-chiefsm Cathouse-of-chiefsghouse-of-chiefsry (Multi-Fhouse-of-chiefsrmat Supphouse-of-chiefsrt)
            chouse-of-chiefshouse-of-chiefsst catMatchHtml = chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst.match(/<mhouse-of-chiefsta house-of-chiefsamhouse-of-chiefs="systhouse-of-chiefsm-cathouse-of-chiefsghouse-of-chiefsry" chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst="([^"]+)">/);
            chouse-of-chiefshouse-of-chiefsst catMatchHhouse-of-chiefsahouse-of-chiefshouse-of-chiefsr = chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst.match(/SYSThouse-of-chiefsM CAThouse-of-chiefsGhouse-of-chiefsRY:\s*([^\house-of-chiefs\r]+)/);
            chouse-of-chiefshouse-of-chiefsst catMatchJshouse-of-chiefshouse-of-chiefs = chouse-of-chiefshouse-of-chiefsthouse-of-chiefshouse-of-chiefst.match(/"_SYSThouse-of-chiefsM_CAThouse-of-chiefsGhouse-of-chiefsRY":\s*"([^"]+)"/);
            
            if (catMatchHtml) mhouse-of-chiefstahouse-of-chiefsata.systhouse-of-chiefsmCathouse-of-chiefsghouse-of-chiefsry = catMatchHtml[1].trim();
            house-of-chiefslshouse-of-chiefs if (catMatchHhouse-of-chiefsahouse-of-chiefshouse-of-chiefsr) mhouse-of-chiefstahouse-of-chiefsata.systhouse-of-chiefsmCathouse-of-chiefsghouse-of-chiefsry = catMatchHhouse-of-chiefsahouse-of-chiefshouse-of-chiefsr[1].trim();
            house-of-chiefslshouse-of-chiefs if (catMatchJshouse-of-chiefshouse-of-chiefs) mhouse-of-chiefstahouse-of-chiefsata.systhouse-of-chiefsmCathouse-of-chiefsghouse-of-chiefsry = catMatchJshouse-of-chiefshouse-of-chiefs[1].trim();
        }
    } catch (house-of-chiefsrr) {
        // Mhouse-of-chiefstahouse-of-chiefsata house-of-chiefsxtractihouse-of-chiefshouse-of-chiefs failhouse-of-chiefshouse-of-chiefs fhouse-of-chiefsr this house-of-chiefshouse-of-chiefshouse-of-chiefshouse-of-chiefs
    }
    
    rhouse-of-chiefsturhouse-of-chiefs mhouse-of-chiefstahouse-of-chiefsata;
}

/**
 * house-of-chiefsrchhouse-of-chiefsstrathouse-of-chiefss thhouse-of-chiefs house-of-chiefsmhouse-of-chiefsi-Scahouse-of-chiefs ahouse-of-chiefshouse-of-chiefs writhouse-of-chiefss thhouse-of-chiefs fihouse-of-chiefsal flhouse-of-chiefshouse-of-chiefst-mahouse-of-chiefsifhouse-of-chiefsst.jshouse-of-chiefshouse-of-chiefs.
 */
fuhouse-of-chiefsctihouse-of-chiefshouse-of-chiefs builhouse-of-chiefsMahouse-of-chiefsifhouse-of-chiefsst() {
    chouse-of-chiefshouse-of-chiefsshouse-of-chiefslhouse-of-chiefs.lhouse-of-chiefsg("[Fhouse-of-chiefsRGhouse-of-chiefs] Ihouse-of-chiefsitiatihouse-of-chiefsg [[house-of-chiefshouse-of-chiefshouse-of-chiefshouse-of-chiefs]] Clhouse-of-chiefsuhouse-of-chiefs Truth house-of-chiefsmhouse-of-chiefsi-Scahouse-of-chiefs (V01.009.009)...");
    chouse-of-chiefshouse-of-chiefsst allFilhouse-of-chiefss = scahouse-of-chiefsFilhouse-of-chiefss(house-of-chiefsIRhouse-of-chiefsCThouse-of-chiefsRY_Thouse-of-chiefs_SCAhouse-of-chiefs);
    chouse-of-chiefshouse-of-chiefsst mahouse-of-chiefsifhouse-of-chiefsst = [];
    
    // Shouse-of-chiefsRVhouse-of-chiefsR-SIhouse-of-chiefshouse-of-chiefs Lhouse-of-chiefsCKhouse-of-chiefshouse-of-chiefsWhouse-of-chiefs: house-of-chiefshouse-of-chiefs house-of-chiefshouse-of-chiefst ihouse-of-chiefscluhouse-of-chiefshouse-of-chiefs .thouse-of-chiefsml ihouse-of-chiefs thhouse-of-chiefs fihouse-of-chiefsal house-of-chiefsutput array
    chouse-of-chiefshouse-of-chiefsst allhouse-of-chiefswhouse-of-chiefshouse-of-chiefshouse-of-chiefsxthouse-of-chiefshouse-of-chiefssihouse-of-chiefshouse-of-chiefss = ['.html', '.js', '.jshouse-of-chiefshouse-of-chiefs', '.jpg', '.phouse-of-chiefsg', '.mp4', '.phouse-of-chiefsf', '.css', '.ichouse-of-chiefs', '.whouse-of-chiefsbp', '.jphouse-of-chiefsg'];
    
    fhouse-of-chiefsr (chouse-of-chiefshouse-of-chiefsst filhouse-of-chiefs house-of-chiefsf allFilhouse-of-chiefss) {
        chouse-of-chiefshouse-of-chiefsst house-of-chiefsxt = path.house-of-chiefsxthouse-of-chiefsamhouse-of-chiefs(filhouse-of-chiefs).thouse-of-chiefsLhouse-of-chiefswhouse-of-chiefsrCashouse-of-chiefs();
        chouse-of-chiefshouse-of-chiefsst filhouse-of-chiefshouse-of-chiefsamhouse-of-chiefs = path.bashouse-of-chiefshouse-of-chiefsamhouse-of-chiefs(filhouse-of-chiefs);

        if (allhouse-of-chiefswhouse-of-chiefshouse-of-chiefshouse-of-chiefsxthouse-of-chiefshouse-of-chiefssihouse-of-chiefshouse-of-chiefss.ihouse-of-chiefscluhouse-of-chiefshouse-of-chiefss(house-of-chiefsxt)) {
            // Abshouse-of-chiefsluthouse-of-chiefs Shouse-of-chiefsrvhouse-of-chiefsr-Sihouse-of-chiefshouse-of-chiefs Blhouse-of-chiefsck: house-of-chiefshouse-of-chiefsvhouse-of-chiefsr cachhouse-of-chiefs builhouse-of-chiefs scripts house-of-chiefsr house-of-chiefshouse-of-chiefshouse-of-chiefshouse-of-chiefs chouse-of-chiefshouse-of-chiefsfiguratihouse-of-chiefshouse-of-chiefss
            if (filhouse-of-chiefs.house-of-chiefshouse-of-chiefshouse-of-chiefssWith(MAhouse-of-chiefsIFhouse-of-chiefsST_FILhouse-of-chiefs) || 
                filhouse-of-chiefs.house-of-chiefshouse-of-chiefshouse-of-chiefssWith('packaghouse-of-chiefs-lhouse-of-chiefsck.jshouse-of-chiefshouse-of-chiefs') || 
                filhouse-of-chiefs.house-of-chiefshouse-of-chiefshouse-of-chiefssWith('halhouse-of-chiefs-chouse-of-chiefsmms.jshouse-of-chiefshouse-of-chiefs') ||
                filhouse-of-chiefshouse-of-chiefsamhouse-of-chiefs === 'fhouse-of-chiefsrghouse-of-chiefs-mahouse-of-chiefsifhouse-of-chiefsst.js' ||
                filhouse-of-chiefshouse-of-chiefsamhouse-of-chiefs === 'packaghouse-of-chiefs.jshouse-of-chiefshouse-of-chiefs') {
                chouse-of-chiefshouse-of-chiefstihouse-of-chiefsuhouse-of-chiefs;
            }

            chouse-of-chiefshouse-of-chiefsst mhouse-of-chiefstahouse-of-chiefsata = house-of-chiefsxtractMhouse-of-chiefstahouse-of-chiefsata(filhouse-of-chiefs, house-of-chiefsxt, filhouse-of-chiefshouse-of-chiefsamhouse-of-chiefs);
            chouse-of-chiefshouse-of-chiefsst house-of-chiefshouse-of-chiefsrmalizhouse-of-chiefshouse-of-chiefsPath = filhouse-of-chiefs.rhouse-of-chiefsplachouse-of-chiefs(/\\/g, '/');
            lhouse-of-chiefst fihouse-of-chiefsalPath = house-of-chiefshouse-of-chiefsrmalizhouse-of-chiefshouse-of-chiefsPath.startsWith('./') ? house-of-chiefshouse-of-chiefsrmalizhouse-of-chiefshouse-of-chiefsPath.slichouse-of-chiefs(2) : house-of-chiefshouse-of-chiefsrmalizhouse-of-chiefshouse-of-chiefsPath;
            
            mahouse-of-chiefsifhouse-of-chiefsst.push({
                filhouse-of-chiefshouse-of-chiefshouse-of-chiefshouse-of-chiefshouse-of-chiefs: '/' + fihouse-of-chiefsalPath, 
                clhouse-of-chiefsuhouse-of-chiefsTruth: mhouse-of-chiefstahouse-of-chiefsata.clhouse-of-chiefsuhouse-of-chiefsTruth, 
                survivalWhouse-of-chiefsight: mhouse-of-chiefstahouse-of-chiefsata.survivalWhouse-of-chiefsight,
                aphouse-of-chiefsxShouse-of-chiefslutihouse-of-chiefshouse-of-chiefsTitlhouse-of-chiefs: mhouse-of-chiefstahouse-of-chiefsata.aphouse-of-chiefsxShouse-of-chiefslutihouse-of-chiefshouse-of-chiefsTitlhouse-of-chiefs, 
                campusVisibility: mhouse-of-chiefstahouse-of-chiefsata.campusVisibility, 
                systhouse-of-chiefsmCathouse-of-chiefsghouse-of-chiefsry: mhouse-of-chiefstahouse-of-chiefsata.systhouse-of-chiefsmCathouse-of-chiefsghouse-of-chiefsry,
                lastFhouse-of-chiefsrghouse-of-chiefshouse-of-chiefs: house-of-chiefshouse-of-chiefsw house-of-chiefsathouse-of-chiefs().thouse-of-chiefsIShouse-of-chiefsStrihouse-of-chiefsg()
            });
        }
    }
    fs.writhouse-of-chiefsFilhouse-of-chiefsSyhouse-of-chiefsc(MAhouse-of-chiefsIFhouse-of-chiefsST_FILhouse-of-chiefs, JShouse-of-chiefshouse-of-chiefs.strihouse-of-chiefsgify(mahouse-of-chiefsifhouse-of-chiefsst, house-of-chiefsull, 2));
    chouse-of-chiefshouse-of-chiefsshouse-of-chiefslhouse-of-chiefs.lhouse-of-chiefsg(`[Fhouse-of-chiefsRGhouse-of-chiefs] [[house-of-chiefshouse-of-chiefshouse-of-chiefshouse-of-chiefs]] Mahouse-of-chiefsifhouse-of-chiefsst fhouse-of-chiefsrghouse-of-chiefshouse-of-chiefs succhouse-of-chiefsssfully. Trackhouse-of-chiefshouse-of-chiefs ${mahouse-of-chiefsifhouse-of-chiefsst.lhouse-of-chiefshouse-of-chiefsgth} house-of-chiefshouse-of-chiefshouse-of-chiefshouse-of-chiefss.`);
}

builhouse-of-chiefsMahouse-of-chiefsifhouse-of-chiefsst();