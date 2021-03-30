using UnityEngine;
using UnityStandardAssets.CrossPlatformInput;
using Cinemachine;
using System.Collections.Generic;

public class NextCameraClick : MonoBehaviour
{
    private int currentIndex = 0;

    private List<CinemachineVirtualCamera> cameras = new List<CinemachineVirtualCamera>();

    // Start is called before the first frame update
    void Start()
    {
        // Alle Kameras hinzufügen
        cameras.Add(GameObject.Find("Cam Schloss").GetComponent(typeof(CinemachineVirtualCamera)) as CinemachineVirtualCamera);
        cameras.Add(GameObject.Find("Cam Hafen").GetComponent(typeof(CinemachineVirtualCamera)) as CinemachineVirtualCamera);
        cameras.Add(GameObject.Find("Cam Boot").GetComponent(typeof(CinemachineVirtualCamera)) as CinemachineVirtualCamera);
        cameras.Add(GameObject.Find("Cam Boot 2").GetComponent(typeof(CinemachineVirtualCamera)) as CinemachineVirtualCamera);
        cameras.Add(GameObject.Find("Cam Brunnen Kirche").GetComponent(typeof(CinemachineVirtualCamera)) as CinemachineVirtualCamera);
        Debug.Log("cameras: " + cameras.Count);
    }

    // Update is called once per frame
    void Update()
    {
        handleActiveCamera();
    }

    private void handleActiveCamera() {
        if (CrossPlatformInputManager.VirtualAxisReference("NextCameraIndex").GetValue != 0) {
            // Next Camera zurücksetzen, sonst wird Klick öfters gefeuert
            CrossPlatformInputManager.VirtualAxisReference("NextCameraIndex").Update(0);

            // Priorität aller Kameras auf 0 setzen
            foreach (var camera in cameras) {
                camera.Priority = 0;
            }

            // Index um 1 erhöhen
            currentIndex += 1;

            // Kameras loopen
            if (currentIndex >= cameras.Count) {
                currentIndex = 0;
            }

            // Aktive Kamera auswählen
            cameras[currentIndex].Priority = 9999;
        }
    }
}
