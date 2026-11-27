// The app's headless page, which Miro loads on every board with the app
// installed: clicking the app's icon in the toolbar opens the panel
miro.board.ui.on('icon:click', async () => {
    await miro.board.ui.openPanel({ url: 'panel.html' })
})
