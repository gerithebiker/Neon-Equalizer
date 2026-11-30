# Neon Equalizer – Integration Backlog

## Pending improvements

### P2 – Context-sensitive help
- [ ] Add help descriptions for Jan Meier crossfeed.
- [ ] Add help descriptions for Chu Moy crossfeed.
- [ ] Document crossfeed frequency and attenuation controls.
- [ ] Add help descriptions for balance and balance reset.
- [ ] Add help descriptions for Peace profile import.
- [ ] Add help descriptions for AutoZoom.
- [ ] Document Curve menu selection and right-click behavior.
- [ ] Add help descriptions for curve offset and visibility controls.
- [ ] Add help descriptions for toolbar layout selection.

### P2 – Audio processing validation
- [ ] Validate crossfeed headroom and clipping behavior.
- [ ] Further validate Peace profile conversion accuracy.
- [ ] Document unsupported Peace profile features.

### P3 – Public release preparation
- [ ] Introduce a custom build version identifier.
- [ ] Disable or redirect upstream update checks.
- [ ] Document integration features and known limitations.
- [ ] Prepare installer and portable distributions.
- [ ] Generate SHA256 checksums.
- [ ] Verify license compliance and attribution.

### P3 – Repository maintenance
- [ ] Review upstream PR decisions.
- [ ] Synchronize with upstream changes.
- [ ] Remove superseded experimental branches when no longer needed.

## Development principles

- Keep independent upstream contributions in separate branches.
- Use the integration branch for combined features.
- Preserve existing functionality and appearance unless changes are necessary.
- Avoid unnecessary DSP modifications.
- Test changes before publishing.
- Keep Auto Preamp unchanged unless a verified issue requires modification.